import type { ActionState } from "@/app/portal/actions";
import * as data from "./data";
import { AssetInput, checkAssetFile, parse, str, values } from "./forms";
import type { PortalMarket } from "./types";

// Large files go from the browser straight to storage, in two steps around the upload:
//   1. prepare: check the form and the file's name, size and type, then hand out a one-time upload link
//   2. save:    record the file the browser put at that path
// Callers check the user may add files to the market before either step.

export type UploadTicket = { path: string; token: string };

/** Step 1. Field errors come back before anything is uploaded, so a missing title costs no upload. */
export async function prepareAssetUpload(formData: FormData, marketId: string | null): Promise<UploadTicket | ActionState> {
  const p = parse(AssetInput, formData);
  const fileError = checkAssetFile(str(formData, "fileName"), Number(str(formData, "fileSize")), str(formData, "fileType"));
  if (!p.ok || fileError) {
    const state = p.ok ? { ok: false, values: values(formData), message: "Check the highlighted fields." } : p.state;
    return { ...state, errors: { ...state.errors, ...(fileError ? { file: fileError } : {}) } };
  }
  return data.startAssetUpload(marketId, str(formData, "fileName"));
}

/** Step 2. Null when saved. The path must be one step 1 could have handed out for this market. */
export async function saveUploadedAsset(formData: FormData, market: PortalMarket | null): Promise<ActionState | null> {
  const path = str(formData, "filePath");
  const folder = data.assetFolder(market?.id ?? null);
  if (!path.startsWith(folder) || !/^[\w./-]+$/.test(path) || path.includes("..")) {
    return { ok: false, values: values(formData), errors: { file: "Choose the file again." } };
  }
  const p = parse(AssetInput, formData);
  if (!p.ok) {
    await data.discardUpload(path);
    return p.state;
  }
  await data.addUploadedAsset({ ...p.data, market, path });
  return null;
}
