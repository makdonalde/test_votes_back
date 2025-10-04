import { NextFunction, Request, Response, Router } from "express";

import { Controller } from "../../interfaces/controller";
import { ResponseDto } from "../../interfaces/response.dto";
import { getClientIp } from "../../utils/get-client-up";

import { ideaService } from "./idea.service";

export class IdeaController implements Controller {
  public path = "/idea";
  public router = Router();
  constructor() {
    this.initializeRoutes();
    /*************  ✨ Windsurf Command ⭐  *************/
    /**
     * Initializes the routes for the IdeaController.
     * The route is /idea and it returns all ideas in the database.
     */
    /*******  a4be3ad5-a098-44d0-8cf7-bf67f9222150  *******/
  }

  private initializeRoutes() {
    this.router.get(`${this.path}/`, this.ideas);
  }

  private async ideas(req: Request, res: Response, next: NextFunction) {
    const ipAddress = getClientIp(req);

    const result = await ideaService.getIdeas(ipAddress);

    return res.json(new ResponseDto(result));
  }
}
