/**
 * The site's Worker runs only for the pane JSON a joined
 * qmu site reads to open these pages as columns, and
 * answers it with CORS for those sites; every other path
 * is served by the asset layer before any code runs.
 */
import {
  isPaneAssetPath,
  paneAssetFetch,
} from "plgg-cms/edge";

const embedders: ReadonlyArray<string> = [
  "https://qmu.co.jp",
  "https://handbook.qmu.co.jp",
  "https://plgg.qmu.co.jp",
  "https://plggpress.qmu.co.jp",
  "https://plggstrap.qmu.co.jp",
  "https://plgg-flow.qmu.co.jp",
  "https://hrns.qmu.co.jp",
  "https://research.qmu.co.jp",
];

type AssetFetcher = Readonly<{
  fetch: (request: Request) => Promise<Response>;
}>;

export default {
  fetch: (
    request: Request,
    env: Readonly<{ ASSETS: AssetFetcher }>,
  ): Promise<Response> =>
    isPaneAssetPath(new URL(request.url).pathname)
      ? paneAssetFetch(embedders, env.ASSETS)(request)
      : env.ASSETS.fetch(request),
};
