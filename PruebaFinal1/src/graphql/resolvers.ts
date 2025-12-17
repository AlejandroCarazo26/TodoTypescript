import { IResolvers } from "@graphql-tools/utils";
import { getDb } from "../db/mongo";
import { signToken } from "../auth";
import { createBook, getBook, getBookPorID, getBooksFromIDs, getLoansFromBookID, listOfBookIDs } from "../collections/books";
import { borrowBook, createUser, numberOfBooks, validateUser } from "../collections/user";
import { User } from "../types/user";
import { Loan } from "../types/loans";

export const resolvers: IResolvers = {

    Query: {

        books: async(_, {page, size}) => {
            return await getBook(page, size);
        },

        book: async(_, {id}) => {
            return await getBookPorID(id);
        },

        me: async(_, __, { user }) => {
            if(!user) throw new Error ("Debes loguearte primero para continuar");
            
            return {
                _id: user._id.toString(),
                ...user
            }
        }

    },

    Mutation: {

        register: async(_, {email, password}: {email: string, password: string}) => {
            const idDelClienteCreado = await createUser(email, password);
            return signToken(idDelClienteCreado);
        },

        login: async(_, {email, password}: {email: string, password: string}) => {
            const user = await validateUser(email, password);

            if(!user) throw new Error("Esos credenciales son incorrectos");
            return signToken(user._id.toString());
        },

        addBook: async (_, {title, author, price}, { user }) =>{
            if(!user) throw new Error("Tienes que estar logueado para añadir un libro")

            const db = getDb();
            const result = await createBook(title, author, price);

            return result;
            
        },

        borrowBook: async (_, {bookId}, {user}) => {
            if(!user) throw new Error("Tienes que estar logueado para coger un libro")

            return await borrowBook(bookId, user._id);
        }
    },


    User: {
        borrowedBooks: async (parent: User) => {
            return await getBooksFromIDs(parent.books);

        },

        quantityOfBooks: (parent: User) => {
            return numberOfBooks(parent.books);
        },

        borrowebBooksIDs: (parent: User) => {
            return listOfBookIDs(parent.BookList!)
        }

    }

    // Loan: {
    //     book: async (parent: Loan) => {
    //         return await getLoansFromBookID(parent.);
    //     }
    // }

}


//la variable quantity of books tiene que ser el número de libros que tiene el usuario