import { SortOperation, SortAlgorithmModule } from "../../types";
import { compareArrayElements, swapArrayElements } from "../operations";

function* insertionSort(data: number[]): Generator<SortOperation> {
  let i = 1;
  while (i < data.length) {
    let j = i;
    while (j > 0) {
      const op = compareArrayElements(data, j - 1, "<", j);
      yield op;
      if (op.result) break;
      yield swapArrayElements(data, j, j - 1);
      j--;
    }
    i++;
  }
}

export default {
  name: "Insertion Sort" as const,
  sortFn: insertionSort,
} satisfies SortAlgorithmModule;
