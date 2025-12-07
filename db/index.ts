import mongoose from "mongoose";


export default async function connectDB(uri:string) {
    await mongoose.connect(uri!)
        .then(() => console.log("Connnected to mongodb container."))
        .catch((error) => console.log("Failed to connect to mongodb container.", error))
}