import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/dbConnect";
import { PortfolioItem } from "../../../../lib/models";

export async function PATCH(request, { params }) {
  await dbConnect();
  const id = params.id;
  const body = await request.json();
  try {
    // Only update isVisible field
    const updated = await PortfolioItem.findByIdAndUpdate(id, { isVisible: body.isVisible }, { new: true });
    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
