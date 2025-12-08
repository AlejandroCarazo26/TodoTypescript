import { connectToMongo } from "./db/mongo"
import { typeDefs } from "./graphql/schema"
import { resolvers } from "./graphql/resolvers"
import { ApolloServer } from "apollo-server"


const start = async () => {
    await connectToMongo();

    const server = new ApolloServer({typeDefs, resolvers,
        context: ({ req }) => {
            return req;
        }
    });

    await server.listen({ port: 4000});
    console.log("Graphql funcionando y sirviendo maní!")
}

start().catch((err) => {
    console.error("Apollo server error: ", err)
})
