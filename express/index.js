const express = require("express")
const cors = require("cors")
const { MongoClient } = require("mongodb")
require("dotenv").config()

const app = express()
app.use(cors())

const uri = process.env.MONGODB_URI

app.get("/", async (req, res) => {
  try {
    const client = new MongoClient(uri)
    await client.connect()

    const db = client.db("test")
    const collection = db.collection("sample")
    const data = await collection.find({}).toArray()

    await client.close()
    res.json(data)
  } catch (err) {
    console.error(err)
    res.status(500).send("MongoDB 接続エラー")
  }
})

app.listen(3000, () => {
  console.log("server start")
})
