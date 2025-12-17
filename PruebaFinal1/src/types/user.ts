import { Book } from "./books"

export type User = {
    _id?: number,
    email: string,
    password: string,
    books : Array<string>,
    BookList? : Array<Book>
}

