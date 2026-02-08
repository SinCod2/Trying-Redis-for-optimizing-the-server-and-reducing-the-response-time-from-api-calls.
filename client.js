const {Redis} = require("ioredis");

const client = new Redis();

//using this client we will be able to interact with the 6379 server of redis

module.exports = client
