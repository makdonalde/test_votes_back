import { NextFunction, Request, Response, Router } from "express";

import { Controller } from "../../interfaces/controller";
import { ResponseDto } from "../../interfaces/response.dto";
import { getClientIp } from "../../utils/get-client-up";

import { voteService } from "./vote.service";

export class VoteController implements Controller {
  public path = "/votes";
  public router = Router();
  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(`${this.path}/:id`, this.vote);
  }

  private async vote(req: Request, res: Response, next: NextFunction) {
    const ideaId = parseInt(req.params.id!);
    if (isNaN(ideaId))
      return res.status(400).json({ error: "Invalid idea ID" });

    const ipAddress = getClientIp(req);

    const result = await voteService.vote(ideaId, ipAddress);

    return res.json(new ResponseDto(result));
  }
}
