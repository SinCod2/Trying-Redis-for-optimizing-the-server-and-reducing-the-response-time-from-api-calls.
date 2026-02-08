const client = require("./client");

async function init(){
   await client.lpush("messages","Hollllllaaaa")
   await client.lpush("messages","  M OKEY")
   await client.lpush("messages","hOW'S U ")
   await client.lpush("messages","NEED SLEEP");
   const result = await client.rpop("messages");
   console.log(result);
   //this is queue implementation FIFO
}

init();