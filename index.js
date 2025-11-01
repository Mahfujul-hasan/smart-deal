const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 5000;

// MIddleware 
app.use(cors());
app.use(express.json());

// smartDbUser
// KrJm61ROgsrSlCjO

const uri = "mongodb+srv://smartDbUser:KrJm61ROgsrSlCjO@cluster0.vqc4z0k.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


app.get('/', (req, res)=>{
    res.send("smart deals is running");
})

async function run() {
    try{
        await client.connect();
        const db = client.db("smart_db");
        const smartUsersCollection = db.collection("products");

        app.post('/products',async(req, res)=>{
            const newProducts = req.body;
            const result = await smartUsersCollection.insertOne(newProducts);
            res.send(result);
        })

        app.get('/products', async(req, res)=>{
            const cursor = smartUsersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/products/:id', async(req, res)=>{
            const id= req.params.id;
            const query = {
                _id: new ObjectId(id)
            };
            const result = await smartUsersCollection.findOne(query);
            res.send(result);
        })

        app.patch('/products/:id', async(req, res)=>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            const updatedProducts= req.body;
            const update = {
                $set:{
                    name:updatedProducts.name,
                    price: updatedProducts.price
                }
            }
            const result = await smartUsersCollection.updateOne(query, update)

        })

        app.delete('/products/:id', async(req, res)=>{
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)};
            const result= await smartUsersCollection.deleteOne(query);
            res.send(result);
        })

        await client.db("admin").command({ping:1});
        console.log("pinged your deployment. you successfully connected to MongoDB");

    }finally{

    }
    
}
run().catch(console.dir)


app.listen(port, ()=>{
    console.log(`smart deal app listening on port ${port}`);
})
