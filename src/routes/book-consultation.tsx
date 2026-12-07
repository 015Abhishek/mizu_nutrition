import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/book-consultation")({
  beforeLoad: () => {
    throw redirect({ to: "/contact" });
  },
});
