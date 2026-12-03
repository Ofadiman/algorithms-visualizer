import { createFileRoute, notFound } from '@tanstack/react-router'

import { isSortId, sorts } from '../../algorithms/catalog'
import { SortWorkbench } from '../../components/sort-workbench'

export const Route = createFileRoute('/sort/$algorithm')({
  beforeLoad: ({ params }) => {
    if (!isSortId(params.algorithm)) throw notFound()
    return { algorithm: params.algorithm }
  },
  head: ({ params }) =>
    isSortId(params.algorithm) ? { meta: [{ title: `${sorts[params.algorithm].name} · Algorithm Visualizer` }] } : {},
  component: SortPage
})

function SortPage() {
  const { algorithm } = Route.useRouteContext()
  return <SortWorkbench algorithm={algorithm} />
}
