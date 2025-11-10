import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.newResponse(null, 204);
});

export default app;
