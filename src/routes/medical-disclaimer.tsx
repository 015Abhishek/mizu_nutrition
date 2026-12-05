import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { pageMeta } from "@/config/seo";
import { legal } from "@/data/legal";

export const Route = createFileRoute("/medical-disclaimer")({
  head: () => ({ meta: pageMeta(legal.disclaimer.title, legal.disclaimer.description) }),
  component: () => <LegalPage doc={legal.disclaimer} />,
});
