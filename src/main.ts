import "dotenv/config";
import App from "./app";
import { IdeaController } from "./modules/idea/idea.controller";
import { VoteController } from "./modules/vote/vote.controller";
import { validateEnv } from "./utils/validate-env";

validateEnv();

const app = new App([new VoteController(), new IdeaController()]);

app.listen();
