import { cleanEnv, port, str } from "envalid";

export function validateEnv() {
  cleanEnv(process.env, {
    NODE_ENV: str(),
    POSTGRES_DB: str(),
    POSTGRES_USER: str(),
    POSTGRES_PASSWORD: str(),
    POSTGRES_HOST: str(),
    POSTGRES_PORT: port(),
    PORT: port(),
  });
}
