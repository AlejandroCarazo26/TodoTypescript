import {gql} from "apollo-server"

export const typeDefs = gql`

    type User {
        id: ID!
        email: String!
        listOfMyGames: [VideoGame!]
    }


    type VideoGame {
        _id: ID!, 
        name: String!, 
        platform: String!,
        releaseYear: Int
    }  

    type Query {

        me: User,
        getVideoGames : [VideoGame!]!
        getVideoGame(id: ID!) : VideoGame

    }

    type Mutation {
        addVideoGame(name: String!, releaseYear: Int, platform: String!): VideoGame!
        register(email: String!, password: String!) : String!
        login(email: String!, password: String!): String!
        addVideoGameToMyList(VideoGameID: ID!): User!

    }
`;