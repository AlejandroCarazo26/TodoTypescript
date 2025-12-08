import { IResolvers } from "@graphql-tools/utils";
import { getDb } from "../db/mongo";
import { Collection, ObjectId } from "mongodb";
import { signToken } from "../auth";
import { validate } from "graphql";
import { createUser, validateUser } from "../collections/users";



const COLLECTION = "Videojuegos";

export const resolvers: IResolvers = {
    Query: {
        getVideoGames: async() => {
            const db = getDb();
            return db.collection(COLLECTION).find().toArray();
        },
        getVideoGame : async (_, {_id}: {_id:string}) => {
            const db = getDb();
            return db.collection(COLLECTION).findOne( {_id: new ObjectId(_id)})

        },

        me: async(_, __, { user }) => {
            if(!user) return null;
            
            return {
                id: user._id.toString(),
                email: user.email
            }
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
        },

        register: async(_, {email, password}: {email: string, password: string}) => {
            const userId = await createUser(email, password);
            return signToken(userId);
        },

        login: async(_, {email, password}: {email: string, password: string}) => {
            const user = await validateUser(email, password);

            if(!user) throw new Error("Esos credenciales te los has inventao Paqui");
            return signToken(user._id.toString());
        }
    }
}