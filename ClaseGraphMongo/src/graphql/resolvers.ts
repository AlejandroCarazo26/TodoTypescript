import { IResolvers } from "@graphql-tools/utils";
import { getDb } from "../db/mongo";
import { Collection, ObjectId } from "mongodb";

const COLLECTION = "Videojuegos";

export const resolvers: IResolvers = {
    Query: {
        getVideoGames: async() => {
            const db = getDb();
            return await db.collection(COLLECTION).find().toArray();
        },
        getVideoGame : async (_, {_id}: {_id:string}) => {
            const db = getDb();
            return await db.collection(COLLECTION).findOne( {_id: new ObjectId(_id)})

        }
    },

    Mutation: {
        addVideoGame: async (_, {name, releaseYear, platform}: {name: string, releaseYear: number, platform: string}) =>{
            const db = getDb();
            const result = await db.collection(COLLECTION).insertOne({
                name,
                releaseYear, 
                platform
            });

            return {
                _id: result.insertedId,
                name, 
                releaseYear,
                platform
            }
        }
    }
} 