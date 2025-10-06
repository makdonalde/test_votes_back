import express from "express";
import cors from "cors";
import helmet from "helmet";

import { initializeDatabase } from "./config/postgres/postgres.config";
import errorMiddleware from "./middleware/error.middleware";
import { Controller } from "./interfaces/controller";

class App {
  public app: express.Application;

  constructor(controllers: Controller[]) {
    this.app = express();

    this.connectToTheDatabase();
    this.initializeSecurity();
    this.initializeControllers(controllers);
    this.initializeErrorHandling();
  }

  public listen() {
    this.app.listen(process.env.PORT, () => {
      console.log(`App listening on the port ${process.env.PORT}`);
    });
  }

  public getServer() {
    return this.app;
  }

  private initializeSecurity() {
    this.app.use(
      cors({
        origin: "*",
      })
    );

    this.app.use(helmet());
  }

  private initializeErrorHandling() {
    this.app.use(errorMiddleware);
  }

  private initializeControllers(controllers: Controller[]) {
    controllers.forEach((controller) => {
      this.app.use("/", controller.router);
    });
  }

  private async connectToTheDatabase() {
    await initializeDatabase();
  }
}

export default App;
