import { IResolvers } from "@graphql-tools/utils";
import { getDb } from "../db/mongo";
import { Collection, ObjectId } from "mongodb";
import { signToken } from "../auth";
import { validate } from "graphql";
import { createUser, validateUser } from "../collections/users";



const COLLECTION = "Videojuegos";
const COLLETION_USERS = "userVideoGames";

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
                ...user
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
        },

        addVideoGameToMyList: async (_, {VideoGameID}: { VideoGameID: string}, {user}) => {
            if (!user) throw new Error("Por aquí no Puri, logeate");

            const db = getDb();

            const VideoGameToAdd= await db.collection(COLLECTION).findOne({_id: new ObjectId(VideoGameID)});

            if(!VideoGameToAdd) throw new Error("Te lo inventaste");

            await db.collection(COLLETION_USERS).updateOne(
                {_id: user._id},
                { $addToSet: { myVideoGames: VideoGameToAdd._id}}
            );

            const updatedUser = await db.collection(COLLETION_USERS).findOne({ _id: user._id})

            if(!updatedUser) throw new Error("Usuario no encontrado después de la ")

            return {
                id: updatedUser._id.toString(),
                ...updatedUser
            }
        }
    },


    User: {
        listOfMyGames: async(parent) => {
            const db = getDb();
            const listOfVideoGameIDs = parent.listOfMyGames as Array<string> || [];

            const VideoGamesListOfObjects = await db.collection(COLLECTION).find({
                _id: { $in: listOfVideoGameIDs.map(id => new ObjectId(id))}
            }).toArray();

            return VideoGamesListOfObjects;
        }
    }
}