const productsDAO = {};
import product from "../models/product.js";

// Obtener todos los productos
productsDAO.getAll = async () => {
    return await product.find();
};

// Buscar producto por código de barras
productsDAO.getOne = async (barcode) => {
    return await product.findOne({ barcode: barcode });
};

// Insertar producto
productsDAO.insertOne = async (productData) => {
    const newProduct = await product.create(productData);
    return newProduct;
};

// Actualizar producto
productsDAO.updateOne = async (productData) => {
    const updateProduct = await product.findOneAndUpdate(
        { barcode: productData.barcode },
        productData
    );

    return updateProduct;
};

// Eliminar producto
productsDAO.deleteOne = async (barcode) => {
    const deletedProduct = await product.findOneAndDelete({
        barcode: barcode
    });

    return deletedProduct;
};

export default productsDAO;