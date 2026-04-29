import express from "express";
import { CheckoutController } from "./controllers/CheckoutController.js";


const app = express()
app.use(express.json())

const controller = new CheckoutController();

app.post("/checkout",(req,res)=>{
    controller.handle(req,res)
})

app.listen(3000,()=>{
    console.log("Servidor rodando...")
})
