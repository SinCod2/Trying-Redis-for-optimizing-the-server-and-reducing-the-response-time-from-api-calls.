const express = require("express");

const axios = require("axios");

const client = require("./client");



const app = express();

//route
app.get('/',async(req,res)=>{

  //before making the get request to the external api which takes time to response we will check the cache value

  const cacheValue = await client.get('todos');

  if(cacheValue){
    return res.json(JSON.parse(cacheValue));
  }

  //agar cache mai nhi hai toh fetch krenge jo ho rha hai neeche then


  const {data} = await axios.get("https://jsonplaceholder.typicode.com/todos");

  //then fetch krke
  await client.set("todos",JSON.stringify(data));//set krdiye
  await client.expire("todos",30); //ab expiry denge kyuki cache ka renew hona zaroori hai for consistency 30 means 30 secs

  return res.json({success:true,data})
})

app.listen(7001,()=>{
  console.log("Server running at port 7001")
})