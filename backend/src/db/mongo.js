import mongoose from 'mongoose';
import {config,nowUnix} from '../config.js';
const mongoUserSchema=new mongoose.Schema({user_id:{type:Number,unique:true,required:true},first_name:{type:String,required:true},last_name:{type:String,required:true},age:{type:Number,required:true},created_at:{type:Number,default:nowUnix},updated_at:{type:Number,default:nowUnix}},{versionKey:false});
mongoUserSchema.pre('findOneAndUpdate',function updateTimestamp(next){this.set({updated_at:nowUnix()});next()});
export const MongoUser=mongoose.model('MongoUser',mongoUserSchema);
async function retryConnection(action,label,attempts=20){for(let attempt=1;attempt<=attempts;attempt+=1){try{await action();console.log(`${label} connected`);return}catch(error){if(attempt===attempts)throw error;console.log(`${label} is not ready, retry ${attempt}/${attempts}`);await new Promise(resolve=>setTimeout(resolve,1500))}}}
export async function initMongo(){await retryConnection(()=>mongoose.connect(config.mongoUri),'MongoDB')}
export async function nextMongoUserId(){const lastUser=await MongoUser.findOne().sort({user_id:-1}).lean();return lastUser?lastUser.user_id+1:1}
export function toMongoUserDto(user){return {id:user.user_id,first_name:user.first_name,last_name:user.last_name,age:user.age,created_at:user.created_at,updated_at:user.updated_at}}
