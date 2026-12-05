import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { pageMeta } from "@/config/seo";
import { legal } from "@/data/legal";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({ meta: pageMeta(legal.terms.title, legal.terms.description) }),
  component: () => <LegalPage doc={legal.terms} />,
});
