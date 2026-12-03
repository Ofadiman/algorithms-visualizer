import type { SortId } from "./catalog";

type Operation = "ready" | "compare" | "swap" | "write" | "complete";

export interface SortFrame {
  values: readonly number[];
  active: readonly number[];
  operation: Operation;
  message: string;
  comparisons: number;
  changes: number;
}

interface SortOperations {
  values: number[];
  compare(left: number, right: number): number;
  swap(left: number, right: number): void;
  write(index: number, value: number): void;
}

function quickSort({ values, compare, swap }: SortOperations) {
  function partition(first: number, last: number) {
    if (first >= last) return;

    let lower = first;
    for (let index = first; index < last; index++) {
      if (compare(index, last) <= 0) {
        swap(lower, index);
        lower++;
      }
    }
    swap(lower, last);
    partition(first, lower - 1);
    partition(lower + 1, last);
  }

  partition(0, values.length - 1);
}

function mergeSort({ values, compare, write }: SortOperations) {
  function sort(first: number, last: number) {
    if (last - first < 2) return;

    const middle = Math.floor((first + last) / 2);
    sort(first, middle);
    sort(middle, last);

    const merged = [];
    let left = first;
    let right = middle;
    while (left < middle && right < last) {
      merged.push(compare(left, right) <= 0 ? values[left++] : values[right++]);
    }
    merged.push(...values.slice(left, middle), ...values.slice(right, last));
    merged.forEach((value, index) => write(first + index, value));
  }

  sort(0, values.length);
}

function heapSort({ values, compare, swap }: SortOperations) {
  function siftDown(root: number, size: number) {
    let parent = root;
    while (parent * 2 + 1 < size) {
      const left = parent * 2 + 1;
      const right = left + 1;
      const larger = right < size && compare(right, left) > 0 ? right : left;
      if (compare(parent, larger) >= 0) return;

      swap(parent, larger);
      parent = larger;
    }
  }

  for (let index = Math.floor(values.length / 2) - 1; index >= 0; index--) {
    siftDown(index, values.length);
  }
  for (let end = values.length - 1; end > 0; end--) {
    swap(0, end);
    siftDown(0, end);
  }
}

function insertionSort({ values, compare, swap }: SortOperations) {
  for (let index = 1; index < values.length; index++) {
    for (let current = index; current > 0 && compare(current - 1, current) > 0; current--) {
      swap(current - 1, current);
    }
  }
}

function selectionSort({ values, compare, swap }: SortOperations) {
  for (let index = 0; index < values.length - 1; index++) {
    let minimum = index;
    for (let candidate = index + 1; candidate < values.length; candidate++) {
      if (compare(candidate, minimum) < 0) minimum = candidate;
    }
    swap(index, minimum);
  }
}

function bubbleSort({ values, compare, swap }: SortOperations) {
  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false;
    for (let index = 0; index < end; index++) {
      if (compare(index, index + 1) > 0) {
        swap(index, index + 1);
        swapped = true;
      }
    }
    if (!swapped) return;
  }
}

const algorithms: Record<SortId, (operations: SortOperations) => void> = {
  "quick-sort": quickSort,
  "merge-sort": mergeSort,
  "heap-sort": heapSort,
  "insertion-sort": insertionSort,
  "selection-sort": selectionSort,
  "bubble-sort": bubbleSort,
};

export function traceSort(algorithm: SortId, input: readonly number[]): SortFrame[] {
  const values = [...input];
  const frames: SortFrame[] = [];
  let comparisons = 0;
  let changes = 0;

  function record(operation: Operation, active: readonly number[], message: string) {
    frames.push({ values: [...values], active, operation, message, comparisons, changes });
  }

  record("ready", [], "Play or step forward to begin sorting.");

  algorithms[algorithm]({
    values,
    compare(left, right) {
      comparisons++;
      record("compare", [left, right], `Compare ${values[left]} and ${values[right]}.`);
      return values[left] - values[right];
    },
    swap(left, right) {
      if (left === right) return;
      const first = values[left];
      const second = values[right];
      values[left] = second;
      values[right] = first;
      changes++;
      record("swap", [left, right], `Swap ${first} and ${second}.`);
    },
    write(index, value) {
      values[index] = value;
      changes++;
      record("write", [index], `Write ${value} at position ${index + 1}.`);
    },
  });

  record("complete", [], "The values are in ascending order.");
  return frames;
}
