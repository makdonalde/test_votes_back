import { AppDataSource } from "../../config/postgres/postgres.config";
import HttpException from "../../exception/HttpException";
import { ideaService } from "../idea/idea.service";
import { Vote } from "./vote.entity";

class VoteService {
  constructor(
    private readonly voteRepository = AppDataSource.getRepository(Vote),
    private readonly queryRunner = AppDataSource.createQueryRunner()
  ) {}
  async vote(ideaId: number, ipAddress: string) {
    await this.queryRunner.connect();
    await this.queryRunner.startTransaction();

    const idea = await ideaService.getIdea(ideaId);

    const existingVote = await this.voteRepository.findOne({
      where: { ideaId, ipAddress },
    });

    if (existingVote) {
      await this.queryRunner.rollbackTransaction();
      throw new HttpException(409, "You have already voted for this idea");
    }

    const ipVotesCount = await this.voteRepository
      .createQueryBuilder("vote")
      .where("vote.ipAddress = :ipAddress", { ipAddress })
      .getCount();

    if (ipVotesCount >= 10) {
      await this.queryRunner.rollbackTransaction();
      throw new HttpException(
        409,
        "You have reached the vote limit for this IP"
      );
    }

    const vote = new Vote();
    vote.ideaId = ideaId;
    vote.ipAddress = ipAddress;
    await this.voteRepository.save(vote);

    idea.votesCount += 1;
    await ideaService.updateIdea(idea);

    await this.queryRunner.commitTransaction();

    return {
      id: idea.id,
      title: idea.title,
      description: idea.description,
      createdAt: idea.createdAt,
      votesCount: idea.votesCount,
    };
  }
}

export const voteService = new VoteService();
