import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing from the server environment.");

    // Use explicit DNS resolvers for MongoDB Atlas SRV lookups.
    // Override with DNS_SERVERS in .env if your network requires different resolvers.
    const dnsServers = (process.env.DNS_SERVERS || "8.8.8.8,8.8.4.4")
        .split(",")
        .map((server) => server.trim())
        .filter(Boolean);

    dns.setServers(dnsServers);

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
};

export default connectDB;
