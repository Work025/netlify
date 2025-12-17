import { useState } from "react";
import "../../Stayles/Main.css";
import Maindata from "../../Data/Main.json";

function Main() {
    const [products] = useState(Maindata);

    const addToCart = (product) => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        const exist = cart.find(item => item.id === product.id);

        if (exist) {
            exist.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
    };

    return (
        <div className="main">
            <div className="main-name">
                <h2>Explore All Swag</h2>
            </div>

            <div className="main-card">
                {products.map(item => (
                    <div className="card" key={item.id}>
                        <img src={item.image} alt={item.title} />

                        <button onClick={() => addToCart({
                            id: item.id,
                            name: item.title,
                            price: item.price,
                            img: item.image
                        })}>
                            <i className="fas fa-cart-shopping"></i> Add to Cart
                        </button>

                        <div className="card-name">
                            <h3>{item.title}</h3>
                            <span>${item.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Main;
