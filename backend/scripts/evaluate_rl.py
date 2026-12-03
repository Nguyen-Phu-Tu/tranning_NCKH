"""Evaluate a frozen model. Defaults define the official held-out benchmark."""
import argparse
import csv
import json
from pathlib import Path

import numpy as np

from app.modules.simulation.domain.controllers import SCENARIOS
from app.modules.simulation.domain.evaluation import OFFICIAL_SEEDS, OFFICIAL_STEPS, benchmark_config, evaluate_scenario
from app.modules.simulation.domain.q_agent import MODEL_DIR, QTrafficAgent

RESULTS = Path(__file__).resolve().parents[1] / "results"


def write_csv(path: Path, rows: list[dict]) -> None:
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=rows[0])
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--steps", nargs="+", type=int, default=list(OFFICIAL_STEPS))
    parser.add_argument("--seeds", type=int, default=len(OFFICIAL_SEEDS))
    parser.add_argument("--start-seed", type=int, default=OFFICIAL_SEEDS.start)
    parser.add_argument("--scenario", nargs="+", choices=SCENARIOS, default=list(SCENARIOS))
    parser.add_argument("--model", type=Path, default=MODEL_DIR)
    parser.add_argument("--output", type=Path, help="Defaults to results/ for the published protocol, results/custom/ otherwise")
    args = parser.parse_args()
    if min(args.steps) < 1 or args.seeds < 1 or args.start_seed < 0:
        parser.error("Expected positive horizons and seed count, nonnegative starting seed")
    if len(set(args.scenario)) != len(args.scenario) or len(set(args.steps)) != len(args.steps):
        parser.error("Each scenario and horizon must appear only once")
    agent = QTrafficAgent(args.model)
    legacy = np.load(RESULTS/"legacy_q_table.npy", allow_pickle=False)
    seeds = range(args.start_seed, args.start_seed + args.seeds)
    config = benchmark_config(agent, args.steps, seeds, args.scenario)
    official = config == benchmark_config(agent) and args.model.resolve() == MODEL_DIR
    output = args.output or (RESULTS if official else RESULTS / "custom")
    if not official and output.resolve() == RESULTS:
        parser.error("Use a separate output directory for a custom evaluation")
    raw, summaries = [], []
    for steps in args.steps:
        for name in args.scenario:
            rows, groups = evaluate_scenario(name, SCENARIOS[name],
                seeds,steps,agent,legacy)
            raw.extend(rows)
            summaries.extend(groups)
    output.mkdir(parents=True,exist_ok=True)
    write_csv(output/"evaluation_raw.csv",raw)
    write_csv(output/"evaluation_summary.csv",summaries)
    for name,data in (("experiment_config",config),("evaluation_summary",dict(config=config,items=summaries))):
        (output/f"{name}.json").write_text(json.dumps(data,indent=2,allow_nan=False)+"\n",encoding="utf-8")
    print(f"{len(raw)} paired-controller runs, {len(summaries)} groups, {output}")


if __name__ == "__main__":
    main()
