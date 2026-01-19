import { gql } from "graphql-tag";

export const typeDefs = gql`
type Member {
  id: ID!
  name: String!
  email: String!
  phone: String
  address: String
  dateOfBirth: String
  gender: String
  joinedDate: String!
  status: MemberStatus!
  libraryCard: LibraryCard
  issuedBooks: [Issue!]
}

enum MemberStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}

type LibraryCard {
  cardNumber: String!
  issuedDate: String!
  expiryDate: String!
  isActive: Boolean!
  cardType: CardType!
  maxBooksAllowed: Int!
  fineBalance: Float!
  member: Member!
}

enum CardType {
  STUDENT
  STAFF
  PUBLIC
}

type Book {
  id: ID!
  title: String!
  subtitle: String
  author: String!
  publisher: String
  isbn: String!
  edition: String
  category: String
  language: String
  totalCopies: Int!
  availableCopies: Int!
  rackNumber: String
  addedDate: String!
}

type Issue {
  id: ID!
  book: Book!
  member: Member!
  issueDate: String!
  dueDate: String!
  returnDate: String
  fineAmount: Float
  status: IssueStatus!
}

enum IssueStatus {
  ISSUED
  RETURNED
  OVERDUE
  LOST
}

type Query {
  members: [Member!]
  books: [Book!]
  issues: [Issue!]
}
`;
