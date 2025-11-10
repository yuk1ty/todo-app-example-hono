import { Hono } from "hono";
import healthCheck from "../handler/healthCheck";

const app = new Hono();

app.route("/hc", healthCheck);

export default app;
