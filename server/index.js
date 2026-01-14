import app from "./app.js";
import ConnectDBwithApp from "./database.js";
import * as dotenv from "dotenv";
import { config } from "dotenv";
import express from "express";
app.use(express.json());

config({
    path: "./config.env",
});

const startServer = async () => 
{
  await ConnectDBwithApp(process.env.DB_URL);
  const port = process.env.PORT || 3000; 
  app.listen(port, () => {
    console.log(`Server is working at port ${process.env.PORT}`);
  });
};

startServer();
