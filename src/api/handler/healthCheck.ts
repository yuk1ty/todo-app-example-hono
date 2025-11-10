import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.newResponse(null, 204);
});

const router = new Hono();

router.route("/hc", app);

export default router;
