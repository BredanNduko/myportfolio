import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The demos are files in public/demo, so this only runs for an address with no file behind it,
 * such as a group inside the social network after a refresh. Go back to the start of that demo.
 */
const DEMOS =
  /^(designforge|detecto|go-reloaded|guidely|kura-safi|leave|lem-in|mathe|myclassroom|net-cat|pos|social-network|tithe-easy|wholessync)\/./;

export const Route = createFileRoute("/demo/$")({
  beforeLoad: ({ params }) => {
    const demo = params._splat?.match(DEMOS)?.[1];
    if (demo) throw redirect({ href: `/demo/${demo}/` });
    throw redirect({ to: "/projects" });
  },
});
