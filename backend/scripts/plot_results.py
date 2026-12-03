"""Optional report figures: python -m pip install matplotlib, then python -m scripts.plot_results."""
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    results = ROOT/"results"
    domain = ROOT/"app/modules/simulation/domain"
    data = json.loads((results/"evaluation_summary.json").read_text())
    curve = json.loads((domain/"training_curve.json").read_text())
    meta = json.loads((domain/"model_metadata.json").read_text())
    fig,axes = plt.subplots(2,1,figsize=(10,8),layout="constrained")
    names = list(data["config"]["scenarios"])
    positions = np.arange(len(names))
    for ax,key,label in zip(axes,("mean_wait","mean_throughput"),("Observed wait (s/vehicle)","Throughput (vehicles/s)")):
        for i,policy in enumerate(("fixed","rule","legacy","rl")):
            rows = {r["scenario"]:r for r in data["items"] if r["steps"]==200 and r["controller"]==policy}
            ax.bar(positions+(i-1.5)*.2,[rows[n][key] for n in names],.2,label=policy)
        ax.set_xticks(positions,names)
        ax.set_ylabel(label)
        ax.legend(ncols=4)
    fig.savefig(results/"benchmark.png",dpi=140)
    plt.close(fig)
    fig,axes = plt.subplots(3,1,figsize=(9,9),layout="constrained")
    for ax,key,label in zip(axes,("avg_reward","avg_wait_time"),("Mean step reward","Observed wait (s/vehicle)")):
        ax.plot([p["episode"] for p in curve],[p[key] for p in curve])
        ax.set(xlabel="Episode",ylabel=label)
    for name,trial in meta["trials"].items():
        axes[2].plot([p["episode"] for p in trial["checkpoints"]],[p["cost"] for p in trial["checkpoints"]],marker="o",label=name)
    axes[2].set(xlabel="Checkpoint episode",ylabel="Validation cost")
    axes[2].legend()
    fig.savefig(results/"learning.png",dpi=140)
    plt.close(fig)


if __name__=="__main__":
    main()
