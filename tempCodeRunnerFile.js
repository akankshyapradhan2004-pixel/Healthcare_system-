const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
  await client.connect();

  // ✅ Select database (instead of use("admin"))
  const db = client.db("admin");

  // ✅ Select collection
  const collection = db.collection("patients");

  // ✅ Find one document
  const result = await collection.findOne({
    name: "Rahul Sharma",
    age: 45
  });

  console.log(result);
}

main();