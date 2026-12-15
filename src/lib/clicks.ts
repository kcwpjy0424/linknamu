import { getClicksCollection } from "@/lib/mongodb";

/** 링크 id별 클릭 수. DB가 설정되지 않았거나 오류가 나면 빈 객체를 돌려줍니다. */
export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await getClicksCollection();
    if (!col) return {};
    const docs = await col.find({}).toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("[clicks] 클릭 수 조회 실패", err);
    return {};
  }
}

export async function incrementClick(linkId: string): Promise<boolean> {
  const col = await getClicksCollection();
  if (!col) return false;
  await col.updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );
  return true;
}
