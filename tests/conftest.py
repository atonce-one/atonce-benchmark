import json
import shutil
from pathlib import Path

import pytest

from benchmark.catalog import DesignSystem
from benchmark.screen import Screen, ScreenParser

COMPONENTS = {
    "Navbar": (
        "Section, top of the screen only.",
        "type Props = { title?: string };\nexport const Navbar = ({ title }: Props) => <header>{title}</header>;\n",
    ),
    "Sticky": (
        "Part, not a section. Pins chrome.",
        "import type { ReactNode } from 'react';\ntype Props = { side?: 'top' | 'bottom'; children?: ReactNode };\n"
        "export const Sticky = ({ children }: Props) => <div>{children}</div>;\n",
    ),
    "PosterShelf": (
        "Section. A shelf of posters.",
        "type Props = { title?: string; posters?: { imageSrc: string }[] };\n"
        "export const PosterShelf = ({ title }: Props) => <section>{title}</section>;\n",
    ),
    "Button": (
        "Part, not a section. A wide button.",
        "type Props = { label: string };\nexport const Button = ({ label }: Props) => <button>{label}</button>;\n",
    ),
}
BUILD_CSS = ".flex{display:flex}.mt-2{margin-top:.5rem}.hover\\:bg-x:hover{opacity:.5}\n"
GOOD_SCREEN = """import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Sticky } from '@ds/components/Sticky';

export function GoodScreen() {
    const [count] = useState(0);
    return (
        <>
            <Sticky side="top">
                <Navbar title="Hi" />
            </Sticky>
            <PosterShelf title={`Items ${count}`} posters={[{ imageSrc: '/asset-manager/ivi/ios/files/a.jpg' }]} />
        </>
    );
}
"""
BAD_SCREEN = """import { Button } from '@ds/components/Button';
import { Missing } from '@ds/components/Missing';
import { Card } from './components/Card';
import clsx from 'clsx';

function BadScreen() {
    return (
        <div className="flex mt-2 p-[13px]" style={{ padding: 4 }}>
            <Button label="x" />
            <Card />
            <Missing />
            <img src="https://example.com/a.png" className={clsx('flex')} />
        </div>
    );
}

export default BadScreen;
export { BadScreen };
"""
ROOT_SCREEN = """import { Navbar } from './components/Navbar';
import { PosterShelf } from './components/PosterShelf';
import { Sticky } from './components/Sticky';

export function RootScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar title="Root" />
            </Sticky>
            <PosterShelf title="Shelf" />
        </>
    );
}
"""
ALIASED_SCREEN = """import { PosterShelf } from '@/components/PosterShelf';

export function AliasedScreen() {
    return (
        <>
            <PosterShelf title="Aliased" />
        </>
    );
}
"""
COPIED_SCREEN = """import { Button } from './components/Button';
import { Card } from './components/Card';
import { PosterShelf } from '@ds/components/PosterShelf';

export function CopiedScreen() {
    return (
        <>
            <PosterShelf title="Copied" />
            <Card />
            <Button label="x" />
        </>
    );
}
"""
CARD_SOURCE = "export const Card = () => <div />;\n"
POSTER_BYTES = b"jpeg-a"
REFERENCE_IMAGE = b"png"
TASK_BRIEFS = {
    "cancel_flow": "---\ncategory: flow\n---\nDesign a five-screen cancellation flow.\n",
    "home": "---\ncategory: screen\n---\nStart from the `root` page and design the home screen.\n",
    "search": "---\ncategory: screen\n---\nDesign the search screen.\n",
}
TASK_REQUIREMENTS = "The requirements of the brief.\n\n- a reason picker\n- a Continue button\n- a retention offer\n"
ASSETS_SCREEN = """import { PosterShelf } from '@ds/components/PosterShelf';

const posters = [
    { imageSrc: '../../assets/posters/a.jpg' },
    { imageSrc: 'posters/a.jpg' },
    { imageSrc: './assets/copy.jpg' },
    { imageSrc: './assets/own.jpg' },
    { imageSrc: 'posters/missing.jpg' },
    { imageSrc: 'https://example.com/b.png' },
    { imageSrc: '/asset-manager/ivi/ios/files/x.jpg' },
    { imageSrc: '/api/v0/base/ivi-ios/asset-content/ivi/ios/files/a.jpg' },
    { imageSrc: '/api/v0/assets/scopes/base/s/by-global-id/gid_asset_0123456789abcdef0123456789abcdef/content' },
    { imageSrc: `/asset-manager/ivi/ios/files/flags/flag_${'ru'}.svg` },
];

export function AssetsScreen() {
    return (
        <>
            <PosterShelf title="Assets" posters={posters} />
        </>
    );
}
"""


def _component_file(name: str) -> str:
    description, source = COMPONENTS[name]
    return f"/**\n * {description}\n */\n{source}"


@pytest.fixture(scope="session")
def ds_root(tmp_path_factory: pytest.TempPathFactory) -> Path:
    root = tmp_path_factory.mktemp("ds")
    (root / "components").mkdir()
    for name in COMPONENTS:
        (root / "components" / f"{name}.tsx").write_text(_component_file(name))
    (root / "styles").mkdir()
    (root / "styles" / "build.css").write_text(BUILD_CSS)
    (root / "screens" / "u").mkdir(parents=True)
    (root / "screens" / "u" / "good.tsx").write_text(GOOD_SCREEN)
    (root / "screens" / "u" / "bad.tsx").write_text(BAD_SCREEN)
    (root / "root.tsx").write_text(ROOT_SCREEN)
    (root / "screens" / "w").mkdir()
    (root / "screens" / "w" / "aliased.tsx").write_text(ALIASED_SCREEN)
    (root / "screens" / "v" / "components").mkdir(parents=True)
    (root / "screens" / "v" / "copied.tsx").write_text(COPIED_SCREEN)
    (root / "screens" / "v" / "components" / "Button.tsx").write_text(_component_file("Button"))
    (root / "screens" / "v" / "components" / "Card.tsx").write_text(CARD_SOURCE)
    (root / "assets" / "posters").mkdir(parents=True)
    (root / "assets" / "posters" / "a.jpg").write_bytes(POSTER_BYTES)
    (root / "assets.tsv").write_text(
        "# url\tname\n/asset-manager/ivi/ios/files/a.jpg\ta.jpg\n"
        "/api/v0/assets/by-global-id/gid_asset_0123456789abcdef0123456789abcdef/content\tlogo\n"
    )
    (root / "screens" / "x" / "assets").mkdir(parents=True)
    (root / "screens" / "x" / "assets_screen.tsx").write_text(ASSETS_SCREEN)
    (root / "screens" / "x" / "assets" / "copy.jpg").write_bytes(POSTER_BYTES)
    (root / "screens" / "x" / "assets" / "own.jpg").write_bytes(b"jpeg-own")
    return root


@pytest.fixture(scope="session")
def ds(ds_root: Path) -> DesignSystem:
    return DesignSystem.load(ds_root)


@pytest.fixture(scope="session")
def good(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "screens" / "u" / "good.tsx")


@pytest.fixture(scope="session")
def bad(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "screens" / "u" / "bad.tsx")


@pytest.fixture(scope="session")
def root_screen(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "root.tsx")


@pytest.fixture(scope="session")
def aliased(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "screens" / "w" / "aliased.tsx")


@pytest.fixture(scope="session")
def copied(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "screens" / "v" / "copied.tsx")


@pytest.fixture(scope="session")
def assets_screen(ds_root: Path) -> Screen:
    return ScreenParser().parse(ds_root / "screens" / "x" / "assets_screen.tsx")


@pytest.fixture
def tasks_dir(tmp_path: Path) -> Path:
    tasks = tmp_path / "tasks"
    for task, brief in TASK_BRIEFS.items():
        (tasks / task).mkdir(parents=True)
        (tasks / task / "brief.md").write_text(brief)
        (tasks / task / "requirements.md").write_text(TASK_REQUIREMENTS)
    (tasks / "cancel_flow" / "reference.png").write_bytes(REFERENCE_IMAGE)
    return tasks


@pytest.fixture
def runs_dir(tmp_path: Path, ds_root: Path) -> Path:
    runs = tmp_path / "runs" / "fixture"
    good, bad = ds_root / "screens" / "u" / "good.tsx", ds_root / "screens" / "u" / "bad.tsx"
    for target, source in (("cancel_flow/1/a.tsx", good), ("cancel_flow/2/b.tsx", bad), ("home/1/c.tsx", bad)):
        (runs / target).parent.mkdir(parents=True)
        shutil.copy(source, runs / target)
    (runs / "manifest.json").write_text(json.dumps({"version": "1.2.3", "model": "m", "date": "2026-11-06"}))
    return runs
