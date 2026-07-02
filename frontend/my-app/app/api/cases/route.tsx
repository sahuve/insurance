import { NextResponse } from "next/server";
import { getCases, saveCases } from "@/app/lib/store";

export async function GET() {
  return NextResponse.json(getCases());
}

export async function POST(req: Request) {
  const body = await req.json();

  saveCases(body.cases);

  return NextResponse.json({ success: true });
}