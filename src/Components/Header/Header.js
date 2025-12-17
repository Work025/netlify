import { useEffect, useState } from "react";
import logo from "../../Assets/headerlogo.png";
import "../../Stayles/Header.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        if (menuOpen) {
            const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
            setCart(savedCart);
        }
    }, [menuOpen]);

    return (
        <>
            {/* BLUR */}
            {menuOpen && (
                <div className="overlay" onClick={() => setMenuOpen(false)}></div>
            )}

            {/* HEADER */}
            <div className="header">
                <div className="header-logo">
                    <img src={logo} alt="logo" />
                </div>

                <div className="header-wrapper">
                    <div className="header-link">
                        <div className="header-i" onClick={() => setMenuOpen(true)}>
                            <i className="fas fa-bag-shopping"></i>

                            {cart.length > 0 && (
                                <span className="cart-count">{cart.length}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* MENU */}
            <div className={`header-menu ${menuOpen ? "active" : ""}`}>
                <div className="menu-top">
                    <span className="menu-title">Your cart</span>
                    <i
                        className="fas fa-xmark"
                        onClick={() => setMenuOpen(false)}
                    ></i>
                </div>

                <div className="menu-body">
                    {cart.length === 0 ? (
                        <>
                            <p>Your cart is empty</p>
                            <span>Continue Shopping →</span>
                        </>
                    ) : (
                        cart.map(item => (
                            <div className="cart-item" key={item.id}>
                                <img src={item.img} alt={item.name} />

                                <div className="cart-info">
                                    <h4>{item.name}</h4>
                                    <span>
                                        ${item.price} × {item.qty}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}

export default Header;
