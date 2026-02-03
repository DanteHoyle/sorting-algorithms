import BubbleSort from "./bubbleSort";
import SelectionSort from "./selectionSort";
import QuickSort from "./quickSort";
import InsertionSort from "./insertionSort";
import HeapSort from "./heapSort";

import { SortAlgorithmModule } from "../../types";

export const SortAlgorithms = [
  BubbleSort,
  SelectionSort,
  QuickSort,
  InsertionSort,
  HeapSort,
] as const satisfies readonly SortAlgorithmModule[];

export type SortAlgorithmName = (typeof SortAlgorithms)[number]["name"];
