import { Children, isValidElement, useEffect, useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, PropMeta, Text } from './types';

type StickySide = 'top' | 'bottom';

type StickyProps = {
    side?: StickySide;
    zIndex?: number;
    children?: ReactNode;
    htmlChildren?: ReactNode;
    disableBodyPadding?: boolean;
    stackChildren?: boolean;
    childZIndexStart?: number;
    childZIndexStep?: number;
};

type StickyPaddingEntry = {
    value: Text;
    priority: Text;
    variableValue: Text;
    variablePriority: Text;
    base: number;
    applied: Text;
    layers: Map<object, number>;
};

const stickyPaddingOwners = new WeakMap<HTMLElement, Map<string, StickyPaddingEntry>>();

const getFiniteNumber = (value: number, fallback: number) => {
    return Number.isFinite(value) ? value : fallback;
};

const SIDE_CLASS: Record<StickySide, string> = {
    top: 'top-0',
    bottom: 'bottom-0',
};

/**
 * Part, not a section. Pins whatever chrome you give it to the top or bottom edge; not the bar itself.
 * It does not draw a bar: it pins an existing one to the screen edge and keeps the parent's offset. Do not choose it instead of Navbar, TabBarApp or StatusBar.
 * Copy one of these:
 * - Top chrome — <Sticky side="top" disableBodyPadding stackChildren={false} children />.
 * - Bottom chrome — <Sticky side="bottom" disableBodyPadding stackChildren={false} children />.
 * - Stacked bottom layers — <Sticky side="bottom" disableBodyPadding children />.
 * @labels ivi, component
 */
const Sticky = ({
    side = 'bottom',
    zIndex = 10,
    children,
    htmlChildren,
    disableBodyPadding = false,
    stackChildren = true,
    childZIndexStart = 1000,
    childZIndexStep = 100,
}: StickyProps) => {
    const ref = useRef<HTMLDivElement | null>(null);
    const content = htmlChildren ?? children;
    const childNodes = Children.toArray(content);
    const safeChildZIndexStart = getFiniteNumber(childZIndexStart, 1000);
    const safeChildZIndexStep = Math.max(1, Math.abs(getFiniteNumber(childZIndexStep, 100)));

    const useStickyLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
    useStickyLayoutEffect(() => {
        if (disableBodyPadding) return;
        const element = ref.current;
        const parent = element?.parentElement;
        const view = element?.ownerDocument.defaultView;
        if (!element || !parent || !view) return;
        const property = side === "top" ? "padding-top" : "padding-bottom";
        const variable = side === "top" ? "--ivi-sticky-padding-top" : "--ivi-sticky-padding-bottom";
        let owners = stickyPaddingOwners.get(parent);
        if (!owners) {
            owners = new Map();
            stickyPaddingOwners.set(parent, owners);
        }
        let entry = owners.get(property);
        if (!entry) {
            const parsed = Number.parseFloat(view.getComputedStyle(parent).getPropertyValue(property));
            entry = {
                value: parent.style.getPropertyValue(property),
                priority: parent.style.getPropertyPriority(property),
                variableValue: parent.style.getPropertyValue(variable),
                variablePriority: parent.style.getPropertyPriority(variable),
                base: Number.isFinite(parsed) ? parsed : 0,
                applied: "",
                layers: new Map(),
            };
            owners.set(property, entry);
        }
        const owner = {};
        const apply = () => {
            const reservation = Math.max(0, ...entry!.layers.values());
            entry!.applied = `${entry!.base + reservation}px`;
            parent.style.setProperty(property, entry!.applied, entry!.priority);
            parent.style.setProperty(variable, entry!.applied);
        };
        const measure = () => {
            let extra = 0;
            if (side === "bottom") {
                element.querySelectorAll<HTMLElement>("[data-tabbar-extra-padding]").forEach((node) => {
                    if (node.closest("[data-sticky-side]") !== element) return;
                    const amount = Number(node.dataset.tabbarExtraPadding);
                    if (Number.isFinite(amount)) extra = Math.max(extra, amount);
                });
            }
            entry!.layers.set(owner, element.offsetHeight + extra);
            apply();
        };
        measure();
        const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
        resize?.observe(element);
        const mutations = typeof MutationObserver === "undefined" ? null : new MutationObserver(measure);
        mutations?.observe(element, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-tabbar-extra-padding"] });
        view.addEventListener("resize", measure);
        return () => {
            resize?.disconnect();
            mutations?.disconnect();
            view.removeEventListener("resize", measure);
            entry!.layers.delete(owner);
            if (entry!.layers.size) {
                apply();
            } else {
                if (parent.style.getPropertyValue(variable) === entry!.applied) {
                    if (entry!.variableValue) parent.style.setProperty(variable, entry!.variableValue, entry!.variablePriority);
                    else parent.style.removeProperty(variable);
                }
                if (parent.style.getPropertyValue(property) === entry!.applied) {
                    if (entry!.value) parent.style.setProperty(property, entry!.value, entry!.priority);
                    else parent.style.removeProperty(property);
                }
                owners!.delete(property);
                if (!owners!.size) stickyPaddingOwners.delete(parent);
            }
        };
    }, [side, disableBodyPadding]);

    const renderContent = () => {
        if (!stackChildren) return content;
        return childNodes.map((child, index) => {
            const layerZIndex = safeChildZIndexStart - index * safeChildZIndexStep;
            const childKey = isValidElement(child) && child.key !== null ? child.key : index;
            return (
                <div
                    key={childKey}
                    data-sticky-layer={index}
                    className="relative z-runtime w-full"
                    style={runtimeVars({ z: String(layerZIndex) })}
                >
                    {child}
                </div>
            );
        });
    };

    return (
        <div
            ref={ref}
            data-sticky-side={side}
            data-sticky-compensates={disableBodyPadding ? undefined : 'true'}
            className={['fixed inset-x-0 z-runtime', SIDE_CLASS[side] ?? SIDE_CLASS.bottom].join(' ')}
            style={runtimeVars({ z: String(zIndex) })}
        >
            {renderContent()}
        </div>
    );
};

export const stickyMeta = {
    side: { label: 'Edge' },
    zIndex: { label: 'Stacking order' },
    children: { hidden: true },
    htmlChildren: { hidden: true },
    disableBodyPadding: { hidden: true },
    stackChildren: { hidden: true },
    childZIndexStart: { hidden: true },
    childZIndexStep: { hidden: true },
} satisfies PropMeta<StickyProps>;

export const stickyVariants = [
    {
        name: 'Top chrome',
        element: (
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Top</div>
            </Sticky>
        ),
    },
    {
        name: 'Bottom chrome',
        element: (
            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Bottom</div>
            </Sticky>
        ),
    },
    {
        name: 'Stacked bottom layers',
        element: (
            <Sticky side="bottom" disableBodyPadding>
                <div className="bg-surface-base-weak-elevated p-3 text-center font-sans text-callout text-text-base-primary">Мини-плеер</div>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Таббар</div>
            </Sticky>
        ),
    },
] satisfies ComponentVariants;

const PreviewChrome = ({ children }: { children: ReactNode }) => (
    <div className="bg-surface-base-plate p-3 text-center font-sans text-callout leading-normal text-text-base-primary">{children}</div>
);

const Preview = () => (
    <div className="relative bg-surface-base-page">
        <Sticky side="top" disableBodyPadding stackChildren={false}>
            <PreviewChrome>Top</PreviewChrome>
        </Sticky>
        <div className="p-12 font-sans text-text-base-secondary">Pinned chrome</div>
        <Sticky side="bottom" disableBodyPadding stackChildren={false}>
            <PreviewChrome>Bottom</PreviewChrome>
        </Sticky>
    </div>
);

export { Sticky };
export { Preview as StickyPreview };
