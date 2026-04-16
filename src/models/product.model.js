// Representación de lo que será tu tabla/colección en la DB
class ProductModel {
    constructor({ id, title, price, category_id }) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.category_id = category_id;
        this.created_at = new Date();
    }
}

module.exports = ProductModel;