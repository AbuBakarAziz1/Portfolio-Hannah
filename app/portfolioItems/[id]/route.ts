import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { PortfolioItem } from "@/lib/models";

export async function PATCH(
  request: Request,
  context: { params: { id: string } }
) {
  await dbConnect();

  const id = context.params.id;
  const body = await request.json();

  try {
    const updated = await PortfolioItem.findByIdAndUpdate(
      id,
      { isVisible: body.isVisible },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
