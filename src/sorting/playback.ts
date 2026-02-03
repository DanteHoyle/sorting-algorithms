import { SortOperation, SortGeneratorFn, SortPlaybackProgress } from "../types";
import { debug, info } from "../util/log";

export default class SortPlayback {
  private currentOp;
  private ops: SortOperation[];
  private initialData: number[];
  private playbackState: number[];
  private finalizedAtOp: Map<number, number>;
  private sortFuncName: string;

  constructor(sortFunc: SortGeneratorFn, data: readonly number[]) {
    this.currentOp = 0;
    this.initialData = [...data];
    this.playbackState = [...data];
    this.finalizedAtOp = new Map();
    this.ops = [];
    this.sortFuncName = sortFunc.name;

    for (const op of sortFunc([...data])) {
      this.ops.push(op);
    }

    for (let dataIndex = 0; dataIndex < data.length; dataIndex++) {
      for (let opIndex = this.ops.length - 1; opIndex >= 0; opIndex--) {
        const op = this.ops[opIndex];
        if (op.type === "swap" && op.indices.includes(dataIndex)) {
          this.finalizedAtOp.set(dataIndex, opIndex);
          break;
        }
      }
    }

    info(`SortPlayback created from ${this.sortFuncName}`);
    debug(this.ops);
    debug(this.finalizedAtOp);
  }

  private swap(indices: [number, number]): void {
    const [a, b] = indices;
    [this.playbackState[a], this.playbackState[b]] = [this.playbackState[b], this.playbackState[a]];
  }

  progress(): SortPlaybackProgress {
    return { current: this.currentOp, total: this.ops.length };
  }

  get state(): readonly number[] {
    return this.playbackState;
  }

  get initialState(): readonly number[] {
    return this.initialData;
  }

  isSorted(index: number): boolean {
    const finalOp = this.finalizedAtOp.get(index) ?? 0;
    return this.currentOp > finalOp;
  }

  reset(): void {
    info("Resetting progress", this.progress());
    this.currentOp = 0;
    this.playbackState = [...this.initialData];
  }

  next(): SortOperation {
    const progress = this.progress();
    if (progress.current === progress.total)
      throw Error(`can't go any further; progress=${progress}`);

    const op = this.ops[this.currentOp++];
    if (op.type == "swap") this.swap(op.indices);
    return op;
  }

  previous(): SortOperation {
    const progress = this.progress();
    if (progress.current === 0) throw Error(`cant go back any further; progress=${progress}`);

    const op = this.ops[this.currentOp--];
    if (op.type == "swap") this.swap(op.indices);
    return op;
  }
}
