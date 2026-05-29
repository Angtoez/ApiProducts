import express from 'express';
import morgan from 'morgan';
import productsRoutes from "./routes/products.routes.js"
const app=express();
//MiddLewares
app.use(express.json());
app.use(morgan("dev"));
//Routes
app.use(productsRoutes);
//start Server 
export default app;

