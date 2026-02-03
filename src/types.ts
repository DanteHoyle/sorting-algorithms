export type ComparisonOperator = "<" | ">";

export type SortCompareOperation = {
  type: "compare";
  indices: [number, number];
  op: ComparisonOperator;
  result: boolean;
};

export type SortSwapOperation = {
  type: "swap";
  indices: [number, number];
};

export type SortOperation = SortCompareOperation | SortSwapOperation;

export type SortGeneratorFn = (data: number[]) => Generator<SortOperation>;

export type SortPlaybackProgress = { current: number; total: number };

export interface SortAlgorithmModule {
  name: string;
  sortFn: SortGeneratorFn;
}
