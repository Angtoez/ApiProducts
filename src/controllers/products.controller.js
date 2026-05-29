import { response } from "express";
import productsDAO from "../dao/products.dao.js";
const productsControllers={};
productsControllers.getAll=(req, res) => {
 productsDAO.getAll()
.then((products) => {
    res.json({
      data: products,
    });
  })
  .catch((error) => {
    res.json({
      error:error,
    });
  })
};

productsControllers.getOne = (req, res) => {
  productsDAO
  .getOne(req.params.barcode)
  .then((product) => {
    if(product)
      res.json ({data:product})
    else
      res.status(404).json({error:"product not found"});
  })
  .catch((error)=> {
    console.error("Error fetching product", error);
    res
    .status(500)
    .json({ error: "On error ocurred while fetching the product"});
  })
};

productsControllers.insertOne=(req, res)=>{
  const product= req.body;
  productsDAO
  .insertOne(product)
  .then((response) =>{
    res.json({
      massage: "product inserted succesfully",
      product: response,
    });
  })
  .catch((error) => {
    console.error ("Error inserting product", error);
    res
    .status(500)
    .json ({error: "On error ocurred while fetching the product" });
  });
};
  productsControllers.updateOne=(req,res)=>{
    productsDAO.updateOne(req.params.barcode,req.body)
    .then(()=>{
      res.json({
        message: "product updated successfully"
      })
    })
    .catch((err)=>{
      console.error("Error al actualizar " +err);
      res.json({
        message: "Servidor no diponible",
        error:err
      })
    }    
    );
  };

  //eliminar producto
  productsControllers.deletedOne=(req,res)=>{
    productsDAO.deleteOne(req.params.barcode)
    .then((result)=>{
      res.json({
        message: "product eliminated successfully",
        product:result
      })
    })
    .catch((err)=>{
       console.error("An has ocurred while deleting the product ");
       res.status(500).json({error:err})
        });
  };
export default productsControllers;