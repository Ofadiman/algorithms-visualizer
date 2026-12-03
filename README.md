# Algorithm Visualizer

Explore [ten classic algorithms in 3D](https://ofadiman.github.io/algorithms-visualizer/). Play, pause, step through, or rewind each run. Drag the scene or focus it and use the arrow keys to rotate. On a touchscreen, tap **Rotate scene** first.

- **Sorting**. Quick Sort, Merge Sort, Heap Sort, Insertion Sort, Selection Sort, and Bubble Sort share one randomized dataset so you can compare them on the same input.
- **Graph search**. Breadth-First Search, Depth-First Search, Dijkstra’s Algorithm, and A* Search run on weighted graph presets. Choose a start and goal, then follow the frontier, visit order, and final path.

## Develop

Install mise before running these commands. [mise](https://mise.jdx.dev/)

```sh
mise trust
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
```

Vite serves the app at `/algorithms-visualizer/`. TanStack Router generates the route tree from `src/routes`.

```sh
mise exec -- pnpm lint
mise exec -- pnpm check-types
mise exec -- pnpm test
mise exec -- pnpm build
```

GitHub Actions runs these checks on pull requests and pushes to `main`. Successful builds on `main` publish to GitHub Pages. Algorithm links use hash routing so they can be opened directly or refreshed on Pages.
