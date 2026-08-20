import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "linknamu";

// 개발 환경에서 HMR(Hot Module Reload)로 인해 매 요청마다 새 커넥션이
// 생성되는 것을 막기 위해 전역 객체에 커넥션 Promise를 캐싱합니다.
const globalWithMongo = global as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

let clientPromise: Promise<MongoClient> | undefined;

/**
 * MongoDB 커넥션을 가져옵니다. 모듈 로드 시점이 아니라 실제 호출 시점에
 * 연결을 시도하므로, MONGODB_URI가 아직 설정되지 않아도 `next build`나
 * 페이지 렌더링 자체는 실패하지 않습니다.
 */
function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error(
      "MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local에 MongoDB Atlas 연결 문자열을 추가해주세요."
    );
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalWithMongo._mongoClientPromise) {
      globalWithMongo._mongoClientPromise = new MongoClient(uri).connect();
    }
    return globalWithMongo._mongoClientPromise;
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }
  return clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}
