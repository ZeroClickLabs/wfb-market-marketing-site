import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId: projectId || "unset", dataset });

type ImageValue = { asset?: { _ref?: string; url?: string } } | null | undefined;

/** A CDN URL for a Sanity image field, or undefined when it's empty. */
export function imageUrl(image: ImageValue, width = 1200): string | undefined {
  if (!image?.asset?._ref && !image?.asset?.url) return undefined;
  return builder.image(image).width(width).fit("max").auto("format").url();
}
