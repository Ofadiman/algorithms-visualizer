export const sorts = {
  "quick-sort": {
    name: "Quick Sort",
    summary: "Partition around a pivot, then sort the smaller partitions.",
    measure: "Average O(n log n)",
  },
  "merge-sort": {
    name: "Merge Sort",
    summary: "Split the list into smaller runs, then merge them in order.",
    measure: "O(n log n)",
  },
  "heap-sort": {
    name: "Heap Sort",
    summary: "Build a max heap and move its largest value to the end.",
    measure: "O(n log n)",
  },
  "insertion-sort": {
    name: "Insertion Sort",
    summary: "Insert each value into its place in the sorted prefix.",
    measure: "Worst O(n²)",
  },
  "selection-sort": {
    name: "Selection Sort",
    summary: "Find the smallest remaining value and move it into place.",
    measure: "O(n²)",
  },
  "bubble-sort": {
    name: "Bubble Sort",
    summary: "Swap neighboring values so the largest values rise to the end.",
    measure: "Worst O(n²)",
  },
} as const;

export const searches = {
  "breadth-first-search": {
    name: "Breadth-First Search",
    summary: "Visit neighbors layer by layer to find the path with the fewest edges.",
    measure: "First in, first out",
  },
  "depth-first-search": {
    name: "Depth-First Search",
    summary: "Follow one branch as far as possible before backtracking.",
    measure: "Last in, first out",
  },
  dijkstra: {
    name: "Dijkstra’s Algorithm",
    summary: "Visit the closest unvisited node by total cost to find the cheapest path.",
    measure: "Lowest total cost",
  },
  "a-star": {
    name: "A* Search",
    summary: "Combine cost so far with an estimate of the cost to the goal.",
    measure: "Cost + estimate",
  },
} as const;

export type SortId = keyof typeof sorts;
export type SearchId = keyof typeof searches;

export function isSortId(id: string): id is SortId {
  return Object.hasOwn(sorts, id);
}

export function isSearchId(id: string): id is SearchId {
  return Object.hasOwn(searches, id);
}
