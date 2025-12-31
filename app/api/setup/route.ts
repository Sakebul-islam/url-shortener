import { createTable } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await createTable();
    return NextResponse.json({
      message: 'Database setup complete. Table "urls" created.',
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to setup DB", details: error },
      { status: 500 }
    );
  }
}
