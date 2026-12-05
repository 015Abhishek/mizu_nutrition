import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { pageMeta } from "@/config/seo";
import { legal } from "@/data/legal";

export const Route = createFileRoute("/cancellation-refund-policy")({
  head: () => ({ meta: pageMeta(legal.refund.title, legal.refund.description) }),
  component: () => <LegalPage doc={legal.refund} />,
});
