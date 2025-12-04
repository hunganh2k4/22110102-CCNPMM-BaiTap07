const productService = require('../services/productService');

const createProduct = async (req, res) => {
    try {
        const data = req.body;
        const result = await productService.createProductService(data);
        return res.status(201).json(result);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ EC: -1, EM: 'Lỗi hệ thống' });
    }
};

const getProducts = async (req, res) => {
    try {
        const query = req.query;
        const result = await productService.getProductsService(query);
        return res.status(200).json(result);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ EC: -1, EM: 'Lỗi hệ thống' });
    }
};

const getProductById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await productService.getProductByIdService(id);
        return res.status(200).json(result);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ EC: -1, EM: 'Lỗi hệ thống' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const result = await productService.updateProductService(id, data);
        if (result.EC === 0) return res.status(200).json(result);
        if (result.EC === 1) return res.status(404).json(result);
        return res.status(500).json(result);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ EC: -1, EM: 'Lỗi hệ thống' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await productService.deleteProductService(id);
        if (result.EC === 0) return res.status(200).json(result);
        if (result.EC === 1) return res.status(404).json(result);
        return res.status(500).json(result);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ EC: -1, EM: 'Lỗi hệ thống' });
    }
};




module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};