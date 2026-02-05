import express from "express";
import commitRoutes from "./routes/commit.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import cors from "cors"

const app = express();

app.use(express.json({ limit: "5mb" }));

app.use(cors({origin:"*"}))
// health check
app.get("/", (_, res) => {
  res.json({ status: "ok", service: "commit-ai" });
});

// routes
app.use("/generate-commit", commitRoutes);

// global error handler
app.use(errorMiddleware);

export default app;
