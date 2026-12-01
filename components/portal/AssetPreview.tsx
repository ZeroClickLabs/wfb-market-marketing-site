import type { PortalAsset } from "@/lib/portal/types";

const IMAGE = /\.(png|jpe?g|gif|webp|svg)$/i;

/** True when the browser can show the file as an image. */
export const isImageAsset = (a: Pick<PortalAsset, "fileName" | "url">) => IMAGE.test(a.fileName) || a.url.startsWith("data:image/");

/**
 * The card's top panel: the image itself, or the file type in large letters for a PDF. It links to the
 * file, which opens in a new tab.
 */
export function AssetPreview({ asset, padding = "p-4" }: { asset: PortalAsset; padding?: string }) {
  const ext = (asset.fileName.split(".").pop() ?? "file").toUpperCase();
  return (
    <a
      href={asset.url}
      target="_blank"
      rel="noopener"
      className={`group grid aspect-[4/3] place-items-center border-b-3 border-ink bg-kraft text-ink no-underline focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-focus focus-visible:outline-solid ${padding}`}
    >
      <span className="sr-only">Open {asset.title} in a new tab</span>
      {isImageAsset(asset) ? (
        // eslint-disable-next-line @next/next/no-img-element -- previews of the file as uploaded
        <img src={asset.url} alt="" className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      ) : (
        <span aria-hidden="true" className="grid size-28 place-items-center rounded-md border-3 border-ink bg-paper font-display text-[40px] uppercase shadow-print-sm">{ext}</span>
      )}
    </a>
  );
}

/** Open and Download, side by side. */
export function AssetLinks({ asset, primary = false }: { asset: PortalAsset; primary?: boolean }) {
  return (
    <>
      <a href={asset.downloadUrl ?? asset.url} download={asset.fileName} className={`wfb-btn ${primary ? "wfb-btn-primary" : "wfb-btn-outline"} wfb-btn-sm`}>
        <span>Download</span>
        <span className="sr-only">{`: ${asset.title}`}</span>
      </a>
      <a href={asset.url} target="_blank" rel="noopener" className="wfb-btn wfb-btn-link wfb-btn-sm">
        <span>Open</span>
        <span className="sr-only">{`: ${asset.title}, in a new tab`}</span>
      </a>
    </>
  );
}
