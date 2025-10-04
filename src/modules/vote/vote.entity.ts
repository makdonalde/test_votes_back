import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from "typeorm";

import { Idea } from "../idea/idea.entity";

@Entity()
@Unique(["ideaId", "ipAddress"])
export class Vote {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: "idea_id" })
  ideaId!: number;

  @Column({ name: "ip_address" })
  ipAddress!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @ManyToOne(() => Idea, (idea) => idea.votes, { onDelete: "CASCADE" })
  idea!: Idea;
}
