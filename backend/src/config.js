import dotenv from 'dotenv';
dotenv.config();
export const config={port:Number(process.env.PORT||3000),serverId:process.env.SERVER_ID||'backend-local',postgresUri:process.env.POSTGRES_URI||'postgres://kr4:kr4pass@localhost:5434/kr4_postgres',mongoUri:process.env.MONGO_URI||'mongodb://localhost:27018/kr4_mongo',redisUrl:process.env.REDIS_URL||'redis://localhost:6380'};
export function nowUnix(){return Math.floor(Date.now()/1000)}
