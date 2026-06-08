import express from "express";
import cors from "cors";
import { connectMongo } from "./config/db";
import { env } from "./config/env";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

connectMongo().then(() => {
  app.listen(env.PORT, () =>
    console.log(`🚀 Node.js server running on :${env.PORT}`),
  );
});
