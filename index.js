const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;

// ======= CORS FIX HERE =======
// app.use(cors({
//   origin: "http://localhost:3000",
// }));
app.use(cors())
app.use(express.json());

// ======= MONGO CONNECT =======
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.tksup.mongodb.net/?retryWrites=true&w=majority`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: false,
    deprecationErrors: false,
  }
});

async function run() {
  try {
    await client.connect();

    const db = client.db("traveloop");
    const destinationCollection = db.collection("destinations");

    // -------- HOME ----------
    app.get("/", (req, res) => {
      res.send("Traveloop server is running");
    });

    // -------- GET ALL DESTINATIONS ----------
    app.get("/destinations", async (req, res) => {
      try {
        const result = await destinationCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: "Failed to load destinations" });
      }
    });

    // -------- GET SINGLE DESTINATION ----------
    app.get("/destinations/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const result = await destinationCollection.findOne({
          _id: new ObjectId(id),
        });

        if (!result) {
          return res.status(404).send({ error: "Destination not found" });
        }

        res.send(result);
      } catch (error) {
        res.status(400).send({ error: "Invalid ID format" });
      }
    });

    console.log("MongoDB connected successfully");
  } catch (err) {
    console.log(err);
  }
}
run();

app.listen(port, () => {
  console.log(`Traveloop server running on port ${port}`);
});
