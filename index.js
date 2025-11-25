const express = require('express')
const cors = require('cors')
const app = express()
require('dotenv').config()

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const port = process.env.PORT || 3000


app.use(cors())
app.use(express.json())

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.tksup.mongodb.net/?appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const db = client.db("traveloop")
    const destinationCollection = db.collection('destinations')
    

  

   app.get('/destinations', async (req, res) => {
  try {
    const result = await destinationCollection.find().toArray();
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch destinations" });
  }
});


app.get('/destinations/:id', async (req, res) => {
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
    res.status(3000).send({ error: "Invalid ID format" });
  }
});


   
      

  




    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Treaveloop is running')
})

app.listen(port, () => {
  console.log(`Traveloop listening on port ${port}`)
})
