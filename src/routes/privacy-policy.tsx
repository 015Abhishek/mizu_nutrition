import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { pageMeta } from "@/config/seo";
import { legal } from "@/data/legal";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: pageMeta(legal.privacy.title, legal.privacy.description) }),
  component: () => <LegalPage doc={legal.privacy} />,
});
