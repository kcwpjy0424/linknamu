import { getClicksCollection } from "@/lib/mongodb";

/**
 * 모든 링크의 클릭 수를 한 번의 조회로 가져옵니다. 예: { github: 42, blog: 7 }
 * DB가 설정되지 않았으면 빈 객체를, 조회 중 오류가 나면 예외를 던집니다.
 */
export async function getClickCounts(): Promise<Record<string, number>> {
  const col = await getClicksCollection();
  if (!col) return {};
  const docs = await col.find({}, { projection: { count: 1 } }).toArray();
  return Object.fromEntries(docs.map((d) => [d._id, d.count]));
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
