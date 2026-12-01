import { Button, TextField } from "@/components/wfb";
import { deleteVendorAction, removeFromMarketAction } from "@/app/admin/actions";
import { Panel } from "./ui";

// The admin's two ways of letting a vendor go. Both ask before they act, in a disclosure rather than a
// browser dialog, so they work before any JavaScript loads and read clearly to screen readers.

const summaryClass = "min-h-[44px] cursor-pointer py-2.5 font-sans text-[14px] font-bold text-ink-muted hover:text-ink";

/** "Remove from <market>": off the roster and every date still to come. */
export function RemoveFromMarket({ marketId, marketName, vendorId, vendorName, back }: { marketId: string; marketName: string; vendorId: string; vendorName: string; back: "market" | "vendor" }) {
  return (
    <details className="mt-1">
      <summary className={summaryClass}>Remove from this market</summary>
      <form action={removeFromMarketAction} className="grid gap-3 pb-2">
        <input type="hidden" name="marketId" value={marketId} />
        <input type="hidden" name="vendorId" value={vendorId} />
        <input type="hidden" name="back" value={back} />
        <p className="m-0 font-sans text-[15px] leading-[22px]">
          {vendorName} comes off {marketName} and its upcoming dates, along with their replies and stalls for them. Past dates still show they took part. They aren&rsquo;t emailed.
        </p>
        <div><Button type="submit" variant="outline" size="sm">Remove vendor</Button></div>
      </form>
    </details>
  );
}

/** Deletes the vendor for good, after they type the business name. */
export function DeleteVendor({ vendorId, vendorName, published, nameError }: { vendorId: string; vendorName: string; published: boolean; /** After a submit where the typed name didn't match. */ nameError?: boolean }) {
  return (
    <Panel title="Delete vendor">
      <details id="delete" open={nameError}>
        <summary className={summaryClass}>Delete {vendorName}…</summary>
        <form action={deleteVendorAction} className="grid gap-3 pt-2">
          <input type="hidden" name="vendorId" value={vendorId} />
          <p className="m-0 font-sans text-[15px] leading-[22px]">
            This can&rsquo;t be undone. It deletes their record, contacts, notes, market dates and replies, and their people lose portal access.
            {published ? " Their profile also comes off the website’s Vendors page." : ""} An application they sent stays on file.
          </p>
          <p className="m-0 font-sans text-[15px] leading-[22px]">To let them go without deleting anything, set their status to Inactive instead.</p>
          <TextField name="confirmName" label={`Type “${vendorName}” to confirm`} autoComplete="off" required error={nameError ? "That doesn’t match the business name, so nothing was deleted." : undefined} />
          <div><Button type="submit" variant="primary" size="sm">Delete for good</Button></div>
        </form>
      </details>
    </Panel>
  );
}
