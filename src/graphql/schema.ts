import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type Topic {
    id: ID!
    name: String!
    description: String
    flashcards: [Flashcard!]!
    createdAt: String!
    updatedAt: String!
  }

  type Flashcard {
    id: ID!
    question: String!
    answer: String!
    topic: Topic!
    createdAt: String!
    updatedAt: String!
  }

  input CreateTopicInput {
    name: String!
    description: String
  }

  input UpdateTopicInput {
    name: String
    description: String
  }

  input CreateFlashcardInput {
    question: String!
    answer: String!
    topicId: ID!
  }

  input UpdateFlashcardInput {
    question: String
    answer: String
    topicId: ID
  }

  type Query {
    # Topic Queries
    topics: [Topic!]!
    topic(id: ID!): Topic
    
    # Flashcard Queries
    flashcards: [Flashcard!]!
    flashcard(id: ID!): Flashcard
    flashcardsByTopic(topicId: ID!): [Flashcard!]!
  }

  type Mutation {
    # Topic Mutations
    createTopic(input: CreateTopicInput!): Topic!
    updateTopic(id: ID!, input: UpdateTopicInput!): Topic!
    deleteTopic(id: ID!): Boolean!
    
    # Flashcard Mutations
    createFlashcard(input: CreateFlashcardInput!): Flashcard!
    updateFlashcard(id: ID!, input: UpdateFlashcardInput!): Flashcard!
    deleteFlashcard(id: ID!): Boolean!
  }
`;
