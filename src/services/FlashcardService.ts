import { AppDataSource } from "../db/data-source";
import { Flashcard } from "../entities/Flashcard";
import { Topic } from "../entities/Topic";
import { Repository } from "typeorm";

export class FlashcardService {
  private get flashcardRepository(): Repository<Flashcard> {
    return AppDataSource.getRepository(Flashcard);
  }

  private get topicRepository(): Repository<Topic> {
    return AppDataSource.getRepository(Topic);
  }

  async createFlashcard(question: string, answer: string, topicId: string): Promise<Flashcard> {
    const topic = await this.topicRepository.findOne({ where: { id: topicId } });

    if (!topic) {
      throw new Error("Topic not found");
    }

    const flashcard = this.flashcardRepository.create({
      question,
      answer,
      topic,
      topicId: topic.id,
    });

    return this.flashcardRepository.save(flashcard);
  }

  async getFlashcardById(id: string): Promise<Flashcard | null> {
    return this.flashcardRepository.findOne({
      where: { id },
      relations: {
        topic: true,
      },
    });
  }

  async getFlashcardsByTopic(topicId: string): Promise<Flashcard[]> {
    return this.flashcardRepository.find({
      where: { topic: { id: topicId } },
      relations: {
        topic: true,
      },
      order: { createdAt: "DESC" },
    });
  }

  async getAllFlashcards(): Promise<Flashcard[]> {
    return this.flashcardRepository.find({
      relations: {
        topic: true,
      },
      order: { createdAt: "DESC" },
    });
  }

  async updateFlashcard(
    id: string,
    updates: Partial<Pick<Flashcard, "question" | "answer">> & { topic?: { id: string } },
  ): Promise<Flashcard> {
    const flashcard = await this.flashcardRepository.findOne({
      where: { id },
      relations: {
        topic: true,
      },
    });

    if (!flashcard) {
      throw new Error("Flashcard not found");
    }

    if (updates.topic) {
      const topic = await this.topicRepository.findOne({ where: { id: updates.topic.id } });

      if (!topic) {
        throw new Error("Topic not found");
      }

      flashcard.topic = topic;
      flashcard.topicId = topic.id;
    }

    if (updates.question !== undefined) {
      flashcard.question = updates.question;
    }

    if (updates.answer !== undefined) {
      flashcard.answer = updates.answer;
    }

    return this.flashcardRepository.save(flashcard);
  }

  async deleteFlashcard(id: string): Promise<boolean> {
    const result = await this.flashcardRepository.delete(id);
    return result.affected === 1;
  }
}
