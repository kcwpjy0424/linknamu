import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 HMR에서 연결이 계속 새로 생기지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    // 서버를 5초 안에 못 찾으면 실패로 처리해 API가 오래 멈춰 있지 않게 합니다.
    globalForMongo._mongoClientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      .connect()
      .catch((err) => {
        // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 연결을 시도합니다.
        globalForMongo._mongoClientPromise = undefined;
        throw err;
      });
  }
  return globalForMongo._mongoClientPromise;
}

/** MONGODB_URI가 없으면 null을 돌려줍니다(클릭 수 집계 비활성). */
export async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  const clientPromise = getClientPromise();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(dbName).collection<ClickDoc>("clicks");
}
