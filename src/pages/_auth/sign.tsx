import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div> Hello "/_app/_auth/sign"!</div>
}