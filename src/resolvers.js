const members = [
  {
    id: "1",
    name: "Gokul",
    email: "gokul@gmail.com",
    joinedDate: "2026-01-01",
    status: "ACTIVE"
  }
];

const books = [
  {
    id: "101",
    title: "GraphQL Basics",
    author: "Apollo Team",
    isbn: "123456",
    totalCopies: 5,
    availableCopies: 3,
    addedDate: "2026-01-01"
  }
];

const issues = [
  {
    id: "5001",
    bookId: "101",
    memberId: "1",
    issueDate: "2026-01-10",
    dueDate: "2026-01-20",
    returnDate: null,
    fineAmount: 0,
    status: "ISSUED"
  }
];

export const resolvers = {
  Query: {
    members: () => members,
    books: () => books,
    issues: () => issues
  },

  Member: {
    issuedBooks: (parent) => {
      return issues.filter(
        (issue) => issue.memberId === parent.id
      );
    }
  },

  Issue: {
    book: (parent) => {
      return books.find(
        (book) => book.id === parent.bookId
      );
    },
    member: (parent) => {
      return members.find(
        (member) => member.id === parent.memberId
      );
    }
  }
};
