import { serve } from "@hono/node-server";
import routers from "./api/routers/router";

serve(
  {
    fetch: routers.fetch,
    port: 3001,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
