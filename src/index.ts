import { serve } from "@hono/node-server";
import router from "./api/router/router";

serve(
  {
    fetch: router.fetch,
    port: 3001,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
