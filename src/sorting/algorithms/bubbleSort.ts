import { SortOperation, SortAlgorithmModule } from "../../types";
import { compareArrayElements, swapArrayElements } from "../operations";

function* bubbleSort(data: number[]): Generator<SortOperation> {
  let n = data.length;
  for (;;) {
    let swapped = false;
    for (let i = 1; i < n; i++) {
      const op = compareArrayElements(data, i - 1, ">", i);
      yield op;
      if (op.result) {
        yield swapArrayElements(data, i - 1, i);
        swapped = true;
      }
    }

    if (!swapped) break;
    n--;
  }
}
export default {
  name: "Bubble Sort" as const,
  sortFn: bubbleSort,
} satisfies SortAlgorithmModule;
