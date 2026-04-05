import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { lobbyId, winningTeam } = await req.json();

    const lobby = await prisma.lobby.findUnique({
      where: { id: lobbyId },
      include: { participants: { include: { user: true } }, organizer: true },
    });

    if (!lobby || lobby.status !== "IN_PROGRESS") {
      return NextResponse.json({ error: "Invalid lobby state" }, { status: 400 });
    }

    const totalPool = lobby.entryFee * 10;
    const grossProfit = totalPool - (lobby.prizePool); // Prize pool for winners (60% of total pool)
    
    // Revenue split: 30% Platform, 70% Organizer
    const platformRoyalty = grossProfit * 0.3;
    const organizerCommission = grossProfit * 0.7;
    const winnerAmount = lobby.prizePool / 5;

    // Database transaction to ensure all updates succeed
    await prisma.$transaction(async (tx: any) => {
      // 1. Mark lobby as completed
      await tx.lobby.update({
        where: { id: lobbyId },
        data: { status: "COMPLETED", winningTeam },
      });

      // 2. Pay out winners
      const winners = lobby.participants.filter((p: any) => p.team === winningTeam);
      for (const winner of winners) {
        await tx.user.update({
          where: { id: winner.userId },
          data: { walletBalance: { increment: winnerAmount } },
        });

        await tx.transaction.create({
          data: {
            userId: winner.userId,
            amount: winnerAmount,
            type: "PAYOUT",
            status: "SUCCESS",
          },
        });
      }

      // 3. Pay Organizer commission
      await tx.user.update({
        where: { id: lobby.organizerId },
        data: { walletBalance: { increment: organizerCommission } },
      });

      await tx.transaction.create({
        data: {
          userId: lobby.organizerId,
          amount: organizerCommission,
          type: "COMMISSION",
          status: "SUCCESS",
        },
      });

      // 4. Platform gets its cut (represented by incrementing a global profit or just tracking it)
      // For MVP, we'll just log it as a transaction for the "Admin" user (the system owner)
      // Assume the very first user is the Admin/Owner for this logic
      const adminUser = await tx.user.findFirst({ where: { clerkId: "system_admin" } });
      if (adminUser) {
        await tx.user.update({
          where: { id: adminUser.id },
          data: { walletBalance: { increment: platformRoyalty } },
        });

        await tx.transaction.create({
          data: {
            userId: adminUser.id,
            amount: platformRoyalty,
            type: "COMMISSION",
            status: "SUCCESS",
          },
        });
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
