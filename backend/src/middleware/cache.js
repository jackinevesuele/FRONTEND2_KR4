import {redisClient} from '../db/redis.js';
export function cacheMiddleware(keyBuilder,ttlSeconds){return async(req,res,next)=>{try{const key=keyBuilder(req);const cached=await redisClient.get(key);if(cached)return res.json({source:'cache',data:JSON.parse(cached)});req.cache={key,ttlSeconds};return next()}catch(error){console.log('Cache read error:',error.message);return next()}}}
export async function saveToCache(req,data){if(!req.cache)return;try{await redisClient.set(req.cache.key,JSON.stringify(data),{EX:req.cache.ttlSeconds})}catch(error){console.log('Cache save error:',error.message)}}
