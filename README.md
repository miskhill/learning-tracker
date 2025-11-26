# Learning Tracker API

A GraphQL API for managing learning topics and flashcards, built with Node.js, TypeScript, Express, Apollo Server, TypeORM, and PostgreSQL.

## Features

- **Topics Management**: Create, read, update, and delete learning topics
- **Flashcards Management**: Create, read, update, and delete flashcards within topics
- **GraphQL API**: Full-featured GraphQL API with queries and mutations
- **TypeScript**: Type-safe codebase with TypeScript
- **PostgreSQL**: Relational database with TypeORM for data persistence
- **Environment Configuration**: Easy configuration via environment variables

## Prerequisites

- Node.js v18 or higher
- PostgreSQL 12 or higher
- npm or yarn


## Available Scripts

- `npm run dev` - Start the development server with hot-reload
- `npm run build` - Build the application
- `npm start` - Start the production server
- `npm run typeorm` - Run TypeORM CLI commands
- `npm test` - Run tests (coming soon)
- `npm run lint` - Lint the codebase


## API Documentation

### Queries

- `topics`: Get all topics
- `topic(id: ID!)`: Get a single topic by ID
- `flashcards`: Get all flashcards
- `flashcard(id: ID!)`: Get a single flashcard by ID
- `flashcardsByTopic(topicId: ID!)`: Get all flashcards for a specific topic

### Mutations

#### Topics
- `createTopic(input: CreateTopicInput!)`: Create a new topic
- `updateTopic(id: ID!, input: UpdateTopicInput!)`: Update a topic
- `deleteTopic(id: ID!)`: Delete a topic

#### Flashcards
- `createFlashcard(input: CreateFlashcardInput!)`: Create a new flashcard
- `updateFlashcard(id: ID!, input: UpdateFlashcardInput!)`: Update a flashcard
- `deleteFlashcard(id: ID!)`: Delete a flashcard

## Example Queries

### Create a Topic
```graphql
mutation {
  createTopic(input: { name: "TypeScript", description: "TypeScript Programming Language" }) {
    id
    name
    description
  }
}
```

### Create a Flashcard
```graphql
mutation {
  createFlashcard(input: {
    question: "What is TypeScript?",
    answer: "A typed superset of JavaScript that compiles to plain JavaScript.",
    topicId: "your-topic-id-here"
  }) {
    id
    question
    answer
    topic {
      id
      name
    }
  }
}
```

### Get All Topics with Flashcards
```graphql
query {
  topics {
    id
    name
    description
    flashcards {
      id
      question
      answer
    }
  }
}
```

## linkedin
https://www.linkedin.com/in/gary-smith-dev/

## github
https://github.com/miskhill
