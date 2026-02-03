import { SortAlgorithms, SortAlgorithmName } from "../sorting/algorithms";
import SortAnimatedBars from "./sortAnimatedBars";
import SortPlayback from "../sorting/playback";
import { $e } from "../util/dom";

export interface SortCard {
  root: HTMLDivElement;
  animation: SortAnimatedBars;
}

export const createSortCard = (name: SortAlgorithmName, data: number[]) => {
  const module = SortAlgorithms.find((algo) => algo.name === name);
  if (!module) throw new Error(`Unknown sorting algorithm: ${name}`);

  const animation = new SortAnimatedBars(new SortPlayback(module.sortFn, data));
  const root = $e("div", { className: "sort-card" }, [
    $e("h2", { textContent: name }),
    animation.root,
  ]);

  return {
    root,
    animation,
  };
};
