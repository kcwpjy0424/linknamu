import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";

const validIds = new Set(links.map((l) => l.id));

// POST /api/click  { "linkId": "github" } → 해당 링크 클릭 수 +1
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const recorded = await incrementClick(linkId);
    return NextResponse.json({ ok: true, recorded });
  } catch (err) {
    console.error("[api/click] 클릭 기록 실패", err);
    return NextResponse.json({ error: "클릭 기록에 실패했습니다." }, { status: 500 });
  }
}

// GET /api/click → { counts: { [linkId]: number } }
export async function GET() {
  const counts = await getClickCounts();
  return NextResponse.json({ counts });
}
