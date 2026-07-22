import { app } from "@/app";
import { env } from "@/config/env";

app.listen(env.port, () => {
  console.log(`🚀 Gym Tracker API rodando em http://localhost:${env.port}`);
});
