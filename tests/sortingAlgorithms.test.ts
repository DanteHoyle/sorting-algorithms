import { describe, expect, test, beforeEach } from "vitest";
import { SortAlgorithms } from "../src/sorting/algorithms";
import { SortGeneratorFn, SortOperation } from "../src/types";

const MAX_ITERATIONS = 1000;

const runSort = (genFn: SortGeneratorFn, data: readonly number[]): [number[], SortOperation[]] => {
  const ops: SortOperation[] = [];
  const copyOfData = [...data];
  let iter = 0;
  for (const op of genFn(copyOfData)) {
    ops.push(op);
    if (iter++ > MAX_ITERATIONS) {
      throw new Error(`Exceeded ${MAX_ITERATIONS} operations - possible infinite loop`);
    }
  }
  return [copyOfData, ops];
};

const testCases = [
  { name: "simple unsorted", input: [3, 1, 2], expected: [1, 2, 3] },
  { name: "empty array", input: [], expected: [] },
  { name: "single element", input: [1], expected: [1] },
  { name: "already sorted", input: [1, 2, 3, 4], expected: [1, 2, 3, 4] },
  { name: "reverse sorted", input: [4, 3, 2, 1], expected: [1, 2, 3, 4] },
  { name: "with duplicates", input: [3, 1, 2, 1, 3], expected: [1, 1, 2, 3, 3] },
  { name: "negative numbers", input: [-1, 5, -3, 0, 2], expected: [-3, -1, 0, 2, 5] },
  { name: "all same values", input: [2, 2, 2], expected: [2, 2, 2] },
] as const;

const algorithms = SortAlgorithms.map((algo) => [algo.name, algo.sortFn] as const);

describe.each(algorithms)("%s", (name, sortFn) => {
  describe.each(testCases)("$name", ({ input, expected }) => {
    let sorted: number[];
    let ops: SortOperation[];

    beforeEach((ctx) => {
      [sorted, ops] = runSort(sortFn, input);

      ctx.onTestFailed(() => {
        console.log(`Test Failed: ${ctx.task.name}`);
        console.log(ops);
      });
    });

    test("sorts correctly", () => {
      expect(sorted).toEqual(expected);
    });

    test("emits valid operations", () => {
      ops.forEach((op) => {
        expect(op.indices[0]).toBeGreaterThanOrEqual(0);
        expect(op.indices[0]).toBeLessThan(input.length);
        expect(op.indices[1]).toBeGreaterThanOrEqual(0);
        expect(op.indices[1]).toBeLessThan(input.length);
      });
    });
  });

  describe("mutation and operation types", () => {
    const unsortedInput = [3, 1, 2];
    const sortedInput = [1, 2, 3];
    let unsortedOps: SortOperation[];
    let sortedOps: SortOperation[];

    beforeEach(() => {
      [, unsortedOps] = runSort(sortFn, unsortedInput);
      [, sortedOps] = runSort(sortFn, sortedInput);
    });

    test("does not mutate original array", () => {
      const original = [3, 1, 2];
      const copy = [...original];
      runSort(sortFn, original);
      expect(original).toEqual(copy);
    });

    test("emits swap operations for unsorted input", () => {
      expect(unsortedOps.some((op) => op.type === "swap")).toBe(true);
    });

    test("emits compare operations for multi-element input", () => {
      expect(unsortedOps.some((op) => op.type === "compare")).toBe(true);
    });

    test("emits no swaps for already sorted input", () => {
      expect(sortedOps.some((op) => op.type === "swap")).toBe(false);
    });
  });
});
