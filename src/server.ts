import fastify from "fastify";
import cors from "@fastify/cors";
import * as dotenv from "dotenv";
import toolRoutes from "./routes/tools";
import realtimeRoutes from "./routes/realtime";

dotenv.config();

const app = fastify({
  logger: true,
});

const start = async () => {
  try {
    // CORS setup
    await app.register(cors, {
      origin: true, // Allow all origins for MVP development
    });

    // Register routes
    await app.register(toolRoutes, { prefix: "/api/tools" });
    await app.register(realtimeRoutes, { prefix: "/api/realtime" });

    const port = parseInt(process.env.PORT || "3001");
    await app.listen({ port, host: "0.0.0.0" });
    console.log(`Server listening on port ${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
