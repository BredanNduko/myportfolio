import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old address: this content now lives on the about page. */
export const Route = createFileRoute("/journey")({
  beforeLoad: () => {
    throw redirect({ to: "/about", statusCode: 301 });
  },
});
