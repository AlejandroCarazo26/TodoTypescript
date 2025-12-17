import { ObjectId } from "mongodb"

export type Loan = {
        _id: number,
        user: ObjectId,
        book: ObjectId,
        loanDate: string
    }