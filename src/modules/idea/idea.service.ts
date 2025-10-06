import { AppDataSource } from "../../config/postgres/postgres.config";
import HttpException from "../../exception/HttpException";
import { Idea } from "./idea.entity";

export class IdeaService {
  constructor(
    private readonly ideaRepository = AppDataSource.getRepository(Idea)
  ) {}
  async getIdeas(ipAddress: string) {
    const ideas = await this.ideaRepository
      .createQueryBuilder("idea")
      .leftJoinAndSelect("idea.votes", "vote", "vote.ipAddress = :ipAddress", {
        ipAddress: ipAddress,
      })
      .select([
        "idea.id",
        "idea.title",
        "idea.description",
        "idea.votesCount",
        "idea.createdAt",
        "vote.id",
      ])
      .orderBy("idea.votesCount", "DESC")
      .getMany();

    const ideasWithVoteStatus = ideas.map((idea) => ({
      ...idea,
      isVoted: idea.votes.length > 0,
      votes: undefined,
    }));

    return ideasWithVoteStatus;
  }

  async getIdea(id: number) {
    const idea = await this.ideaRepository.findOne({ where: { id } });
    if (!idea) throw new HttpException(404, "Idea not found");
    return idea;
  }

  async updateIdea(idea: Idea) {
    await this.ideaRepository.save(idea);
  }
}

export const ideaService = new IdeaService();
