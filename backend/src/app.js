import express from "express";

const app = express(); //create an express app
 app.use(express.json()); //middleware to parse json request bodies
// routes import and usage can be added here
import userRouter from "./routes/user.route.js";
//routes decalration
app.use("/api/v1/users", userRouter);

// example route: http://localhost:4000/api/v1/users/register
export default app;