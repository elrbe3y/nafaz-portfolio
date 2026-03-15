import { NextResponse } from "next/server";
import { projects } from "@/lib/projects";

export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(
    { projects },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
      }
    }
  );
}
