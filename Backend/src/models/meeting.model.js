import mongoose ,{Schema} from "mongoose";
const meetingSchema = new.Schema(
 {
  user_id:{type:string},
  meetingCode:{type:string,unique:true},
  data:{type:Data,default:Data.now,required:true}
 
}

);
const Meeting = mongoose.model("Meeting", meetingSchema);

export { Meeting };