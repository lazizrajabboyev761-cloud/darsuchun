import 'dotenv/config'; 

import { mongoose } from 'mongoose';

export function connectDb (){
mongoose.connect(process.env.MONGO_URI)
console.log('db ulandi')

}
