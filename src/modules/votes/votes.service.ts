import { AppDataSource } from "../../config/postgres/postgres.config";
import { Idea } from "../idea/idea.entity";
import { Vote } from "../vote/vote.entity";
import HttpException from "../../exception/HttpException";

class VotesService {
  async vote(ideaId: number, ipAddress: string) {
    const queryRunner = AppDataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    const ideaRepository = queryRunner.manager.getRepository(Idea);
    const voteRepository = queryRunner.manager.getRepository(Vote);

    const idea = await ideaRepository.findOne({ where: { id: ideaId } });
    if (!idea) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(404, "Idea not found");
    }

    const existingVote = await voteRepository.findOne({
      where: { ideaId, ipAddress },
    });

    if (existingVote) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(409, "You have already voted for this idea");
    }

    const ipVotesCount = await voteRepository
      .createQueryBuilder("vote")
      .where("vote.ipAddress = :ipAddress", { ipAddress })
      .getCount();

    if (ipVotesCount >= 10) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(
        409,
        "You have reached the vote limit for this IP"
      );
    }

    const vote = new Vote();
    vote.ideaId = ideaId;
    vote.ipAddress = ipAddress;
    await voteRepository.save(vote);

    idea.votesCount += 1;
    await ideaRepository.save(idea);
    await queryRunner.commitTransaction();

    return {
      id: idea.id,
      title: idea.title,
      votesCount: idea.votesCount,
      currentVotes: ipVotesCount + 1,
    };
  }
}

export const votesService = new VotesService();
