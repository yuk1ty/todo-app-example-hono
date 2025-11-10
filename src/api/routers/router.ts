import { Hono } from "hono";
import healthCheck from "../handler/healthCheck";

const routers = new Hono();

routers.route("/", healthCheck);

export default routers;
