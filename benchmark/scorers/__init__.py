from collections.abc import Callable

from benchmark.scorers.asset_correctness import AssetCorrectnessScorer
from benchmark.scorers.base import Score, Scorer, Scores
from benchmark.scorers.compile_rate import CompileRateScorer
from benchmark.scorers.component_reuse import ComponentReuseScorer
from benchmark.scorers.cross_screen_consistency import CrossScreenConsistencyJudge
from benchmark.scorers.custom_components import CustomComponentsScorer
from benchmark.scorers.design_tokens import DesignTokensScorer
from benchmark.scorers.import_resolution import ImportResolutionScorer
from benchmark.scorers.judge import JudgeContext
from benchmark.scorers.novel_section_handling import NovelSectionHandlingJudge
from benchmark.scorers.page_contract import PageContractScorer
from benchmark.scorers.task_completion import TaskCompletionJudge

# why: this tuple is the registry and the report order; a new metric is one module named after it plus one entry here
SCORERS: tuple[Scorer, ...] = (
    ComponentReuseScorer(),
    ImportResolutionScorer(),
    CustomComponentsScorer(),
    PageContractScorer(),
    DesignTokensScorer(),
    AssetCorrectnessScorer(),
    CompileRateScorer(),
)

# why: a judged metric needs a client and a task set, so it is listed as a class and built per run; it is
# scored only with --judge, after the static scorers
JUDGES: tuple[Callable[[JudgeContext], Scorer], ...] = (
    TaskCompletionJudge,
    CrossScreenConsistencyJudge,
    NovelSectionHandlingJudge,
)

__all__ = ["JUDGES", "SCORERS", "JudgeContext", "Score", "Scorer", "Scores"]
