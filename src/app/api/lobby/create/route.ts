import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { organizerId, entryFee, prizePool } = await req.json();

    // Verify if the user is an organizer
    const user = await prisma.user.findUnique({
      where: { id: organizerId },
    });

    if (user?.role !== "ORGANIZER") {
      return NextResponse.json({ error: "Unauthorized. Organizer license required." }, { status: 403 });
    }

    const lobby = await prisma.lobby.create({
      data: {
        organizerId,
        entryFee,
        prizePool,
        status: "OPEN",
      },
    });

    return NextResponse.json({ success: true, lobby });
  } catch (error) {
    console.error("Match creation error:", error);
    return NextResponse.json({ error: "Failed to create match" }, { status: 500 });
  }
}
