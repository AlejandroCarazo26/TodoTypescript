import {gql} from "apollo-server"

export const typeDefs = gql`


    type User {
        _id: ID!
        email: String!
        borrowedBooks: [Book!]!
        quantityOfBooks: Int!
        borrowebBooksIDs: [String!]!
    }

    type Book {
        _id: ID!
        title: String!
        author: String!
        price: String!
    }

    type Loan {
        _id: ID!
        user: User!
        book: Book!
        loanDate: String!
    }

    type Query {

        me: User
        books(page: Int!, size: Int!): [Book!]!
        book(id: ID!) : Book
    }

    type Mutation {

        register(email: String!, password: String!) : String!
        login(email: String!, password: String!): String!
        addBook(title: String!, author: String!, price: Float!): Book!        
        borrowBook(bookId: ID!): User!

    }
`;