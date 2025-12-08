import {Db, MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();


let client: MongoClient;
let miBaseDeDatosBonita: Db;
const dbName = "DBClaseInicial";

export const connectToMongo = async() => {
    try{

        const mongoUrl = process.env.MONGO_URL;

        client = new MongoClient(mongoUrl!);
        await client.connect();
        miBaseDeDatosBonita = client.db(dbName);

        console.log("Conectado al Mongondo de forma chachipe!")
    }
    catch(err){
        console.log("Error de mondongo majete: ", err);
    }

}

export const getDb = () : Db => miBaseDeDatosBonita;