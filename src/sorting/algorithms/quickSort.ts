import { SortOperation, SortAlgorithmModule } from "../../types";
import { compareArrayElements, swapArrayElements } from "../operations";
function* quickSortPartition(
  data: number[],
  low: number,
  high: number,
): Generator<SortOperation, number> {
  const pivotIndex = high;
  let i = low;

  for (let j = low; j < high; j++) {
    const op = compareArrayElements(data, j, "<", pivotIndex);
    yield op;
    if (op.result) {
      if (i !== j) {
        yield swapArrayElements(data, i, j);
      }
      i++;
    }
  }

  if (i !== high) {
    yield swapArrayElements(data, i, high);
  }
  return i;
}

function* quickSortRecursive(data: number[], low: number, high: number): Generator<SortOperation> {
  if (low < high) {
    const pivotIndex = yield* quickSortPartition(data, low, high);
    yield* quickSortRecursive(data, low, pivotIndex - 1);
    yield* quickSortRecursive(data, pivotIndex + 1, high);
  }
}

function* quickSort(data: number[]): Generator<SortOperation> {
  if (data.length <= 1) return;
  yield* quickSortRecursive(data, 0, data.length - 1);
}

export default {
  name: "Quick Sort" as const,
  sortFn: quickSort,
} satisfies SortAlgorithmModule;
