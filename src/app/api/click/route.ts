import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

/**
 * 링크 클릭 수를 집계합니다.
 * body: { linkId: string }
 * 링크별로 문서를 upsert하며 count를 1씩 증가시킵니다.
 */
export async function POST(request: NextRequest) {
  let linkId: unknown;

  try {
    const body = await request.json();
    linkId = body?.linkId;
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  if (!linkId || typeof linkId !== "string") {
    return NextResponse.json({ error: "linkId가 필요합니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    await db
      .collection("linkClicks")
      .updateOne(
        { linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true }
      );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/click] 클릭 수 기록 실패:", error);
    return NextResponse.json({ error: "클릭 수 기록에 실패했습니다." }, { status: 500 });
  }
}
