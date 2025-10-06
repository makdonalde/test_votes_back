import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";

import { Vote } from "../vote/vote.entity";

@Entity()
export class Idea {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column("text")
  description!: string;

  @Column({ name: "votes_count", default: 0 })
  votesCount!: number;

  @Column({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;

  @OneToMany(() => Vote, (vote) => vote.idea)
  votes!: Vote[];
}
