import { serve } from "bun";
import connectDB from "./db/index";
import User from "./models/User"
import type { IUser } from "./models/User";

const MONGO_URI = process.env.MONGO_URI;

const PORT = Number(process.env.PORT) || 3000;

await connectDB(MONGO_URI!);

serve({
    port: PORT,
    async fetch(req) {
        const url = new URL(req.url)
        const path = url.pathname;
        const method = req.method;

        // GET all Users
        if (path == "/" && method === "GET") {
            const users = await User.find();
            return new Response(JSON.stringify(users), { status: 200 });
        }

        // GET user by uid
        if (path.startsWith("/users/") && method === "GET") {
            const id = path.split("/")[2] as string;
            if (id) {
                let newId = parseInt(id);
                const user = await User.findOne({ uid: newId });
                return new Response(JSON.stringify(user || {}), { status: user ? 200 : 404 });
            }
            return new Response(JSON.stringify('PLEASE PROVIDE ID IN THE URL'), { status: 404 });
        }

        // POST create user
        if (path === "/users" && method === "POST") {
            const data = await req.json() as IUser;
            const newUser = await User.create({ ...data });
            return new Response(JSON.stringify(newUser), { status: 201 });
        }

        // PUT update user
        if (path.startsWith("/users/") && method === "PUT") {
            const id = path.split("/")[2]
            let uid = Number(id);
            const data = await req.json() as IUser;
            let user = await User.findOne({ uid });
            if (!user) {
                return new Response(JSON.stringify({ error: "USER NOT FOUND" }), { status: 404 })
            }

            if (data.name) user.name = data.name;
            if (data.uid) user.uid = data.uid;

            await user.save()

            return new Response(JSON.stringify(user), { status: 200 })
        }

        // DELETE user
        if (path.startsWith("/users/") && method === "DELETE") {
            const id = path.split("/")[2]
            let uid = Number(id);
            const result = await User.deleteOne({ uid })
            return new Response("", { status: result.deletedCount > 0 ? 204 : 404 });
        }

        return new Response("Not found", { status: 404 });
    }
});

console.log("Server running at https://localhost:3000");