import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Topic } from "./Topic";

@Entity("flashcards")
export class Flashcard {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  question!: string;

  @Column()
  answer!: string;

  @ManyToOne(() => Topic, (topic) => topic.flashcards, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "topicId" })
  topic!: Topic;

  @Column({ type: "uuid" })
  topicId!: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;
}
