import { createFileRoute, notFound } from '@tanstack/react-router'

import { isSearchId, searches } from '../../algorithms/catalog'
import { SearchWorkbench } from '../../components/search-workbench'

export const Route = createFileRoute('/search/$algorithm')({
  beforeLoad: ({ params }) => {
    if (!isSearchId(params.algorithm)) throw notFound()
    return { algorithm: params.algorithm }
  },
  head: ({ params }) =>
    isSearchId(params.algorithm)
      ? { meta: [{ title: `${searches[params.algorithm].name} · Algorithm Visualizer` }] }
      : {},
  component: SearchPage
})

function SearchPage() {
  const { algorithm } = Route.useRouteContext()
  return <SearchWorkbench algorithm={algorithm} />
}
