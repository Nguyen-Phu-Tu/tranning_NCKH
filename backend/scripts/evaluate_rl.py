"""Evaluate a frozen model. Defaults define the official held-out benchmark."""
import argparse
import csv
import json
from pathlib import Path

import numpy as np

from app.modules.simulation.domain.controllers import SCENARIOS
from app.modules.simulation.domain.evaluation import evaluate_scenario
from app.modules.simulation.domain.q_agent import MODEL_DIR, QTrafficAgent

RESULTS = Path(__file__).resolve().parents[1] / "results"


def write_csv(path: Path, rows: list[dict]) -> None:
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=rows[0])
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--steps", nargs="+", type=int, default=[200,500,1000])
    parser.add_argument("--seeds", type=int, default=30)
    parser.add_argument("--start-seed", type=int, default=1000)
    parser.add_argument("--scenario", nargs="+", choices=SCENARIOS, default=list(SCENARIOS))
    parser.add_argument("--model", type=Path, default=MODEL_DIR)
    parser.add_argument("--output", type=Path, default=RESULTS)
    args = parser.parse_args()
    if min(args.steps) < 1 or args.seeds < 1 or args.start_seed < 0:
        parser.error("Expected positive horizons and seed count, nonnegative starting seed")
    agent = QTrafficAgent(args.model)
    legacy = np.load(RESULTS/"legacy_q_table.npy", allow_pickle=False)
    config = dict(model_version=agent.metadata["model_version"], sha256=agent.metadata["sha256"],
                  environment=agent.metadata["environment"], fixed_green=agent.metadata["fixed_green"],
                  steps=args.steps, seeds=args.seeds, start_seed=args.start_seed,
                  scenarios={s:SCENARIOS[s] for s in args.scenario})
    raw, summaries = [], []
    for steps in args.steps:
        for name in args.scenario:
            rows, groups = evaluate_scenario(name, SCENARIOS[name],
                range(args.start_seed,args.start_seed+args.seeds),steps,agent,legacy)
            raw.extend(rows)
            summaries.extend(groups)
    args.output.mkdir(parents=True,exist_ok=True)
    write_csv(args.output/"evaluation_raw.csv",raw)
    write_csv(args.output/"evaluation_summary.csv",summaries)
    for name,data in (("experiment_config",config),("evaluation_summary",dict(config=config,items=summaries))):
        (args.output/f"{name}.json").write_text(json.dumps(data,indent=2,allow_nan=False)+"\n",encoding="utf-8")
    print(f"{len(raw)} paired-controller runs, {len(summaries)} groups, {args.output}")


if __name__ == "__main__":
    main()
