import express from "express"
// const express = require('express');
import redis from "./config/redis.js";

const app = express()
const port = 3000;

(async () => {
  await redis.set("test", "Hello Redis");
  const value = await redis.get("test");

  console.log(value);

  await redis.quit();
})();

app.get('/', (req: any, res: any) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
