import mongoose ,{Schema, Document} from "mongoose";

export interface IUser extends Document {
    uid:number,
    name: string,
    createdAt: Date
}

const UserSchema:Schema = new Schema<IUser>(
    {   
        uid:{
            type:Number,
            required:true,
            unique: true
        },
        name:{
            type:String,
            required:true,
            trim:true
        },
        createdAt:{
            type: Date,
            default: Date.now
        }
    },
    {
        versionKey:false
    }
)

export default mongoose.model<IUser>("User", UserSchema);