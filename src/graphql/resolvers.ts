import { TopicService } from "../services/TopicService";
import { FlashcardService } from "../services/FlashcardService";

const topicService = new TopicService();
const flashcardService = new FlashcardService();

export const resolvers = {
  Query: {
    // Topic queries
    topics: async () => {
      return topicService.getAllTopics();
    },
    topic: async (_: any, { id }: { id: string }) => {
      return topicService.getTopicById(id);
    },
    
    // Flashcard queries
    flashcards: async () => {
      return flashcardService.getAllFlashcards();
    },
    flashcard: async (_: any, { id }: { id: string }) => {
      return flashcardService.getFlashcardById(id);
    },
    flashcardsByTopic: async (_: any, { topicId }: { topicId: string }) => {
      return flashcardService.getFlashcardsByTopic(topicId);
    },
  },
  
  Mutation: {
    // Topic mutations
    createTopic: async (_: any, { input }: { input: { name: string; description?: string } }) => {
      return topicService.createTopic(input.name, input.description);
    },
    
    updateTopic: async (
      _: any, 
      { id, input }: { id: string; input: { name?: string; description?: string } }
    ) => {
      return topicService.updateTopic(id, input);
    },
    
    deleteTopic: async (_: any, { id }: { id: string }) => {
      const success = await topicService.deleteTopic(id);
      return success;
    },
    
    // Flashcard mutations
    createFlashcard: async (
      _: any, 
      { input }: { input: { question: string; answer: string; topicId: string } }
    ) => {
      return flashcardService.createFlashcard(input.question, input.answer, input.topicId);
    },
    
    updateFlashcard: async (
      _: any, 
      { 
        id, 
        input 
      }: { 
        id: string; 
        input: { 
          question?: string; 
          answer?: string; 
          topicId?: string 
        } 
      }
    ) => {
      const updates: { question?: string; answer?: string; topic?: any } = {};
      
      if (input.question !== undefined) updates.question = input.question;
      if (input.answer !== undefined) updates.answer = input.answer;
      
      if (input.topicId) {
        updates.topic = { id: input.topicId };
      }
      
      return flashcardService.updateFlashcard(id, updates);
    },
    
    deleteFlashcard: async (_: any, { id }: { id: string }) => {
      const success = await flashcardService.deleteFlashcard(id);
      return success;
    },
  },
  
  Topic: {
    flashcards: async (parent: any) => {
      return flashcardService.getFlashcardsByTopic(parent.id);
    },
  },
  
  Flashcard: {
    topic: async (parent: any) => {
      if (parent.topic) {
        return parent.topic;
      }
      return topicService.getTopicById(parent.topicId);
    },
  },
};
