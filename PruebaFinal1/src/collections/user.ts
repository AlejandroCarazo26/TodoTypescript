import { getDb } from "../db/mongo"
import bcrypt from "bcryptjs"
import { USER_COLLECTION } from "../utils";
import { getBookPorID } from "./books";
import { ObjectId } from "mongodb";
import { User } from "../types/user";



export const createUser = async (email: string, password: string) => {
    const db = getDb();

    const passwordEncr = await bcrypt.hash(password, 10);
    const miUsuario : User = {
        email,
        password: passwordEncr,
        books: []
    }

    const result = await db.collection<User>(USER_COLLECTION).insertOne(miUsuario);

    return result.insertedId.toString();
}


export const validateUser = async (email: string, password: string) => {
    const db = getDb();

    const user = await db.collection(USER_COLLECTION).findOne({email})

    if(!user) throw null;

    const comparacion = await bcrypt.compare(password, user.password);
    if(!comparacion) return null;

    return user;
}


export const borrowBook = async (idDeBook: string, userId: string) => {
    const db = getDb();

    const bookAnadir = await getBookPorID(idDeBook);

    if(!bookAnadir) throw new Error ("Tal libro no existe");

    await db.collection(USER_COLLECTION).updateOne({_id: new ObjectId(userId)}, {$addToSet: {books: idDeBook}});

    const updatedUser = await db.collection(USER_COLLECTION).findOne({_id: new ObjectId(userId)});
    return updatedUser;
}

export const numberOfBooks = (listado: Array<string>) => {
    return listado.length
}