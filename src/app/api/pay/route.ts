import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { amount, type, userId } = await req.json();

    // In a real app, you'd create a Razorpay order here
    // For now, we'll simulate a successful transaction for testing

    const transaction = await prisma.transaction.create({
      data: {
        userId,
        amount,
        type,
        status: "SUCCESS",
      },
    });

    if (type === "LICENSE_FEE" && amount === 999) {
      await prisma.user.update({
        where: { id: userId },
        data: { role: "ORGANIZER" },
      });
    } else if (type === "DEPOSIT") {
       await prisma.user.update({
        where: { id: userId },
        data: { walletBalance: { increment: amount } },
      });
    }

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error("Payout error:", error);
    return NextResponse.json({ error: "Transaction failed" }, { status: 500 });
  }
}
