import { ObjectId } from "mongodb";
import { getDb } from "../db/mongo"
import { BOOK_COLLECTION, LOANS_COLLECTION } from "../utils";
import { Book } from "../types/books";


export const getBook = async (page?: number, size?: number) => {
    const db = getDb();
    page = page || 1;
    size = size || 10;

    return await db.collection(BOOK_COLLECTION).find().skip((page-1) * size).limit(size).toArray();
}

export const getBookPorID = async (id: string) => {
    const db = getDb();
    return await db.collection(BOOK_COLLECTION).findOne({_id: new ObjectId(id)});

}

export const createBook = async (title: string, author: string, price: number) => {
    const db = getDb();

    const miBook : Book= {
        title, 
        author, 
        price
    }

    const result = await db.collection(BOOK_COLLECTION).insertOne({miBook});

    const newBook = await getBookPorID(result.insertedId.toString());
    return newBook;

}


export const getBooksFromIDs = async (ids: Array<string>) => {
    const db = getDb();

    const idsParaMongo = ids.map(x=> new ObjectId(x));

    return await db.collection(BOOK_COLLECTION).find({
        _id: {$in: idsParaMongo}
    }).toArray();
}

export const getLoansFromBookID = async (bookId: ObjectId) => {
    const db = getDb();

    return await db.collection(LOANS_COLLECTION).find({bookId}).toArray();
}

export const listOfBookIDs = (listadoBooks: Array<Book>) => {

    const listadoIDs = listadoBooks.map(a=> (a._id));

    return listadoIDs;
}
