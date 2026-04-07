import { MongoClient } from "mongodb";
//mongoDb Atlas connection string
const url = "mongodb+srv://admin:moin123@cluster0.mpyompj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

const client = new MongoClient(url);
//db name
const dbName = "testdb";
async function main() {
    try {
        //connect to atlas
        await client.connect();
        console.log('Connected to MongoDb Atlas');
    }
    catch (error) {
            console.error("Hello");
    }
}

main();