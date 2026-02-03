import SortPlayback from "../sorting/playback";
import { SortOperation } from "../types";
import { $e } from "../util/dom";

const barStates = ["default", "compare", "swap", "sorted"] as const;
type BarState = (typeof barStates)[number];

const barStateClass = {
  default: "sort-bar-default",
  compare: "sort-bar-compare",
  swap: "sort-bar-swap",
  sorted: "sort-bar-sorted",
} as const satisfies Record<BarState, string>;

export default class SortAnimatedBars {
  readonly root: HTMLDivElement = $e("div", { className: "sort-chart" });
  private bars: HTMLDivElement[] = [];
  private highlightedIndices: number[] = [];

  constructor(
    private playback: SortPlayback,
    private verticalScale: number = 5,
  ) {
    this.initBars();
  }

  private initBars() {
    this.bars = [];
    this.bars = this.playback.initialState.map((value) => {
      const classes = `sort-bar ${barStateClass["default"]}`;
      const bar = $e("div", { className: classes });
      bar.style.height = `${value * this.verticalScale}px`;
      return bar;
    });

    this.root.replaceChildren(...this.bars);
  }

  private clearHighlights() {
    this.highlightedIndices.forEach((i) => {
      const newState: BarState = this.playback.isSorted(i) ? "sorted" : "default";
      this.changeBarState([i], newState);
    });
    this.highlightedIndices = [];
  }

  private changeBarState(indices: number[], newState: BarState) {
    const newStateClass = barStateClass[newState];

    if (newState !== "default" && newState !== "sorted") {
      this.highlightedIndices.push(...indices);
    }

    indices.forEach((i) => {
      barStates.forEach((st) => {
        const cls = barStateClass[st];
        this.bars[i].classList.toggle(cls, cls === newStateClass);
      });
    });
  }

  private runOperation(op: SortOperation, reverse = false): void {
    switch (op.type) {
      case "compare":
        if (!reverse) {
          this.changeBarState(op.indices, "compare");
        }
        break;
      case "swap":
        const [a, b] = op.indices;
        [this.bars[a].style.height, this.bars[b].style.height] = [
          this.bars[b].style.height,
          this.bars[a].style.height,
        ];
        this.changeBarState(op.indices, "swap");
        break;
    }
  }

  next(): void {
    this.clearHighlights();
    const op = this.playback.next();
    this.runOperation(op);
  }

  previous(): void {
    this.clearHighlights();
    const op = this.playback.previous();
    this.runOperation(op, true);
  }

  reset(): void {
    this.playback.reset();
    this.initBars();
  }

  isDone(): boolean {
    const progress = this.playback.progress();
    return progress.current === progress.total;
  }

  isAtBeginning(): boolean {
    return this.playback.progress().current === 0;
  }
}
