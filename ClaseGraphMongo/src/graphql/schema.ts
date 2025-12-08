import {gql} from "apollo-server"

export const typeDefs = gql`
   
    type VideoGame {
    _id: ID!, 
    name: String!, 
    platform: String!,
    releaseYear: Int
    }  

    type Query {
        getVideoGames : [VideoGame!]!,
        getVideoGame(id: ID!) : VideoGame
    }

    type Mutation {
        addVideoGame(name: String!, releaseYear: Int, platform: String!): VideoGame!
    }
`;