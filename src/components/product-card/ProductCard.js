import React from 'react';
import './ProductCard.css';

function ProductCard(props) {
    console.log("ProductCard:", props)
    var prod = props.product;
    
    if (!prod) {
        return <div>Loading product...</div>;
    }
    return ( 
        <div className="product-card">
        <div className="product-image">
            <img src={prod.image} alt={prod.title} height={150} />
        </div>
        <div className="product-info">
            <h3 className="product-title">{prod.title}</h3>
            <p className="product-price">${prod.price}</p>
            <p className="product-description">{prod.description}</p>
            <p className="product-category"><strong>Category:</strong> {prod.category}</p>
            <p className="product-rating"><strong>Rating:</strong> {prod.rating.rate} ⭐</p>
            <button className="add-to-cart-button">Add To Cart</button>
        </div>
    </div>
     );
}

export default ProductCard;
