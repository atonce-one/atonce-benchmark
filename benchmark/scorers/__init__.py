from benchmark.scorers.asset_correctness import AssetCorrectnessScorer
from benchmark.scorers.base import Score, Scorer, Scores
from benchmark.scorers.compile_rate import CompileRateScorer
from benchmark.scorers.component_reuse import ComponentReuseScorer
from benchmark.scorers.custom_components import CustomComponentsScorer
from benchmark.scorers.design_tokens import DesignTokensScorer
from benchmark.scorers.import_resolution import ImportResolutionScorer
from benchmark.scorers.page_contract import PageContractScorer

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

__all__ = ["SCORERS", "Score", "Scorer", "Scores"]
