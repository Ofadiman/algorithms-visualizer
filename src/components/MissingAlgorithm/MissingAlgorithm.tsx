import { Link } from "@tanstack/react-router";
import { messages } from "./MissingAlgorithm.i18n";
import type { MissingAlgorithmProps } from "./MissingAlgorithm.types";

export function MissingAlgorithm(_props: MissingAlgorithmProps) {
  return (
    <main className="mx-auto max-w-[82rem] px-5 py-16 sm:px-8 lg:px-12">
      <h1 className="font-display text-4xl font-bold tracking-tight">{messages.heading}</h1>
      <Link to="/" className="mt-4 inline-flex font-semibold text-accent hover:underline">
        {messages.browse}
      </Link>
    </main>
  );
}
