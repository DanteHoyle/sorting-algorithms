import { SortOperation, SortAlgorithmModule } from "../../types";
import { compareArrayElements, swapArrayElements } from "../operations";

function* selectionSort(data: number[]): Generator<SortOperation> {
  for (let i = 0; i < data.length; i++) {
    let jMin = i;

    for (let j = i + 1; j < data.length; j++) {
      const op = compareArrayElements(data, j, "<", jMin);
      yield op;
      if (op.result) {
        jMin = j;
      }
    }
    if (jMin != i) {
      yield swapArrayElements(data, i, jMin);
    }
  }
}

export default {
  name: "Selection Sort" as const,
  sortFn: selectionSort,
} satisfies SortAlgorithmModule;
