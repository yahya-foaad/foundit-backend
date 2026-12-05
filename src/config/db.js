import mongoose from "mongoose";

let connection = null;

export default function connectDB() {
  if (!connection) {
    connection = mongoose
      .connect(process.env.MONGO_URI)
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m;
      })
      .catch((err) => {
        connection = null;
        throw err;
      });
  }
  return connection;
}
