import { SortOperation, SortAlgorithmModule } from "../../types";
import { compareArrayElements, swapArrayElements } from "../operations";

const iLeftChild = (index: number) => 2 * index + 1;
// const iRightChild = (index: number) => 2 * index + 2;
// const iParent = (index: number) => Math.floor((index - 1) / 2);

function* heapsort(data: number[]): Generator<SortOperation> {
  const count = data.length;
  let start = Math.floor(count / 2);
  let end = count;
  let op: SortOperation;

  if (count === 0) return;

  while (end > 1) {
    if (start > 0) {
      start--;
    } else {
      end--;
      yield swapArrayElements(data, end, 0);
    }

    let root = start;
    while (iLeftChild(root) < end) {
      let child = iLeftChild(root);

      // If right child exists and is greater than left child, use it
      if (child + 1 < end) {
        yield (op = compareArrayElements(data, child, "<", child + 1));
        if (op.result) {
          child++;
        }
      }

      // Compare root with the larger child
      op = compareArrayElements(data, root, "<", child);
      yield op;
      if (op.result) {
        yield swapArrayElements(data, root, child);
        root = child;
      } else {
        break;
      }
    }
  }
}

export default {
  name: "Heap Sort" as const,
  sortFn: heapsort,
} satisfies SortAlgorithmModule;
