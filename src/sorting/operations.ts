import { ComparisonOperator, SortSwapOperation, SortCompareOperation } from "../types";

/** Swap two elements of an array at indexes a & b and return a SortSwapOperation */
export const swapArrayElements = (
  arr: number[],
  indexA: number,
  indexB: number,
): SortSwapOperation => {
  [arr[indexA], arr[indexB]] = [arr[indexB], arr[indexA]];
  return { type: "swap", indices: [indexA, indexB] };
};

/** Compare the values at two indexes in an array and generate a SortSwapOperation */
export const compareArrayElements = (
  arr: number[],
  indexA: number,
  op: ComparisonOperator,
  indexB: number,
): SortCompareOperation => {
  let result: boolean;
  if (op === ">") {
    result = arr[indexA] > arr[indexB];
  } else {
    result = arr[indexA] < arr[indexB];
  }

  return { type: "compare", indices: [indexA, indexB], op: op, result: result };
};
