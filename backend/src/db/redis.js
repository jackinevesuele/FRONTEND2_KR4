import {createClient} from 'redis';
import {config} from '../config.js';
export const redisClient=createClient({url:config.redisUrl});
redisClient.on('error',error=>{console.log('Redis error:',error.message)});
export async function initRedis(){await redisClient.connect();console.log('Redis connected')}
export async function deleteCacheByPrefix(prefix){const keys=await redisClient.keys(`${prefix}*`);if(keys.length>0)await redisClient.del(keys)}
