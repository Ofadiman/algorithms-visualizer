import { createRootRoute } from "@tanstack/react-router";
import { Shell } from "../components/Shell/Shell";
import { MissingAlgorithm } from "../components/MissingAlgorithm/MissingAlgorithm";
import { messages } from "../components/Shell/Shell.i18n";

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: messages.title }] }),
  component: Shell,
  notFoundComponent: MissingAlgorithm,
});
