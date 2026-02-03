import "./css/styles.css";

import { SortAlgorithms } from "./sorting/algorithms";
import { generateData } from "./util/data";
import { $e, getDiv } from "./util/dom";
import { SortCard, createSortCard } from "./components/sortCard";
import { newPlaybackControls } from "./components/plabackControls";

const DATA_LENGTH = 25;

const root = getDiv("root");

const grid = $e("div", { className: "sort-grid" });

const data = generateData(DATA_LENGTH);

const cards: SortCard[] = SortAlgorithms.map((algo) => {
  const card = createSortCard(algo.name, data);
  grid.appendChild(card.root);
  return card;
});

const playbackControls = newPlaybackControls(cards.map((c) => c.animation));

root.appendChild(playbackControls);
root.appendChild(grid);
