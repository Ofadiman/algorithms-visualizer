# Algorithm Visualizer

Explore [ten classic algorithms in 3D](https://ofadiman.github.io/algorithms-visualizer/). Play, pause, step through, or rewind each run. Drag the scene or focus it and use the arrow keys to rotate. On a touchscreen, tap **Rotate scene** first.

- **Sorting**. Quick Sort, Merge Sort, Heap Sort, Insertion Sort, Selection Sort, and Bubble Sort share one randomized dataset so you can compare them on the same input.
- **Graph search**. Breadth-First Search, Depth-First Search, Dijkstra’s Algorithm, and A* Search run on weighted graph presets. Choose a start and goal, then follow the frontier, visit order, and final path.

## Screenshots

### Algorithm catalog

Each entry gives you a short explanation of the algorithm’s strategy before you open it.

![Algorithm Visualizer home page with the 3D preview and all ten catalog entries](docs/screenshots/catalog.webp)

### Sorting playback

Bubble Sort highlights the two bars it’s comparing. The counters show the comparisons and swaps so far.

![Bubble Sort paused on a comparison, with two amber bars and playback controls](docs/screenshots/bubble-sort.webp)

### Weighted graph search

On the weighted detour graph, Dijkstra’s Algorithm reaches the goal in four edges at a total cost of six.

![Dijkstra’s Algorithm showing the lowest-cost path in green, with the visit order and total cost beside it](docs/screenshots/dijkstra.webp)

## Development

Install the pinned tools with `mise install`, then run `pnpm install --frozen-lockfile` and `pnpm dev`.

Run `pnpm test`, `pnpm check-types`, and `pnpm lint` to check changes. `pnpm build` creates the application build.

Run `pnpm format` to format files with Oxfmt's default settings, or `pnpm format:check` to check formatting without changing files. CI checks formatting with the same command.

Run `pnpm storybook` to explore component states and interactions at `http://localhost:6006`. `pnpm build-storybook` creates a static Storybook in `storybook-static/`.

React components follow the file responsibilities in [AGENTS.md](AGENTS.md). Each component lives in `src/components/Component/` and is imported directly from `Component.tsx`.
