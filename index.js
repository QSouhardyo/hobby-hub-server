require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || ;

app.use(cors());
app.use(express.json());

// hobbyHubDB
// FeIAOUIR36xEAd5k

// const uri = "mongodb+srv://hobbyHubDB:FeIAOUIR36xEAd5k@cluster0.zihmzeh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    // await client.connect();
    // const foodCollection = client.db("hobbyDB").collection("groups");
    try {
        // app.get("/all-groups", async (req, res) => {
        //     const result = await foodCollection.find().toArray();
        //     res.send(result);
        // });

        // app.get("/featured", async (req, res) => {
        //     const query = { status: "Available" };
        //     const options = {
        //         sort: { expired_date: -1 },
        //     };
        //     const result = await foodCollection.find(query, options).toArray();
        //     res.send(result);
        // });

        // app.get("/group/:id", async (req, res) => {
        //     const params = req.params.id;
        //     const id = { _id: new ObjectId(params) };
        //     const result = await foodCollection.findOne(id);
        //     res.send(result);
        // });

        // app.post("/add-group", async (req, res) => {
        //     const body = req.body;
        //     const result = await foodCollection.insertOne(body);
        //     res.send(result);
        // });

        // app.get("/my-group/:email", async (req, res) => {
        //     const email = req.params.email;
        //     const query = { user_email: email };
        //     const result = await foodCollection.find(query).toArray();
        //     res.send(result);
        // });

        // app.put("/update-group/:id", async (req, res) => {
        //     const id = req.params.id;
        //     const data = req.body;
        //     const query = { _id: new ObjectId(id) };
        //     const updatedDoc = {
        //         $set: data,
        //     };
        //     const result = await foodCollection.updateOne(query, updatedDoc);
        //     res.send(result);
        // });

        // app.delete("/group/:id", async (req, res) => {
        //     const id = req.params.id;
        //     const query = { _id: new ObjectId(id) };
        //     const result = await foodCollection.deleteOne(query);
        //     res.send(result);
        // });

        // something related to ping/admin. Comment that line also.

        console.log(
            "Pinged your deployment. You successfully connected to MongoDB!"
        );
    } finally {
        // await client.close();
    }
}
run().catch(console.dir);

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
