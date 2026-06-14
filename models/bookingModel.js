let { MongoClient, ObjectId } = require("mongodb");
let url = "mongodb://darchita2006_db_user:4HpeAZEf0RXzpWwL@ac-ea7qy7g-shard-00-00.mrnprsm.mongodb.net:27017,ac-ea7qy7g-shard-00-01.mrnprsm.mongodb.net:27017,ac-ea7qy7g-shard-00-02.mrnprsm.mongodb.net:27017/?ssl=true&replicaSet=atlas-7wmy5r-shard-0&authSource=admin&appName=Cluster0";

let add =(obj,res)=>
{
    let url = "mongodb://darchita2006_db_user:4HpeAZEf0RXzpWwL@ac-ea7qy7g-shard-00-00.mrnprsm.mongodb.net:27017,ac-ea7qy7g-shard-00-01.mrnprsm.mongodb.net:27017,ac-ea7qy7g-shard-00-02.mrnprsm.mongodb.net:27017/?ssl=true&replicaSet=atlas-7wmy5r-shard-0&authSource=admin&appName=Cluster0";
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.insertOne(obj)
    .then((result)=>{res.send(result)})
    .catch((err)=>{res.send(err)})
    .finally(()=>client.close());
}
let get=(res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("Mern");
    let collection = db.collection("events");
    collection.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let updateBooking = (id,obj,res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("Mern");
    let collection = db.collection("events");

    collection.updateOne({_id : new ObjectId(id)},{ $set:obj})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let deleteBooking = (id,res) =>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("Mern");
    let collection = db.collection("events");

    collection.deleteOne({_id : new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

module.exports = { add ,get , updateBooking,deleteBooking};
