import { AppDataSource } from "../db/data-source";
import { Topic } from "../entities/Topic";
import { Repository } from "typeorm";

export class TopicService {
  private get topicRepository(): Repository<Topic> {
    return AppDataSource.getRepository(Topic);
  }

  async createTopic(name: string, description?: string): Promise<Topic> {
    const topic = this.topicRepository.create({
      name,
      description,
    });

    return this.topicRepository.save(topic);
  }

  async getTopicById(id: string): Promise<Topic | null> {
    return this.topicRepository.findOne({
      where: { id },
      relations: {
        flashcards: true,
      },
    });
  }

  async getAllTopics(): Promise<Topic[]> {
    return this.topicRepository.find({
      relations: {
        flashcards: true,
      },
      order: { name: "ASC" },
    });
  }

  async updateTopic(
    id: string,
    updates: Partial<Pick<Topic, "name" | "description">>,
  ): Promise<Topic> {
    const topic = await this.getTopicById(id);
    if (!topic) {
      throw new Error("Topic not found");
    }

    Object.assign(topic, updates);
    return this.topicRepository.save(topic);
  }

  async deleteTopic(id: string): Promise<boolean> {
    const result = await this.topicRepository.delete(id);
    return result.affected === 1;
  }
}
