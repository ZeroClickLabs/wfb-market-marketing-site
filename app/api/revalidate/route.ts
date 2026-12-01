import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

// Sanity calls this when an editor publishes, unpublishes or deletes something (a GROQ-powered
// webhook; see docs/sanity-setup.md). Every query is tagged with the document types it reads, so
// only the pages that use the changed content are rebuilt.

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET isn't set." }, { status: 500 });
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string; _id?: string }>(request, secret, true);
    if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    const type = body?._type;
    if (!type) return NextResponse.json({ message: "No _type in the body" }, { status: 400 });
    // Singletons are tagged by id (which is also their type); collections by type.
    // Expire now rather than serving the old copy once more, so an editor sees the change on their next load.
    revalidateTag(type, { expire: 0 });
    return NextResponse.json({ revalidated: type });
  } catch (error) {
    console.error("[sanity] revalidate webhook failed:", error);
    return NextResponse.json({ message: "Couldn't read the webhook" }, { status: 400 });
  }
}
