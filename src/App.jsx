import { useState } from 'react'
import './App.css'
import { products, categories, contactInfo } from './data';

function App() {
    const [cart, setCart] = useState([]);
    const [activeCategory, setActiveCategory] = useState("Paquetes Básicos");

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const removeFromCart = (indexToRemove) => {
        setCart(cart.filter((_, index) => index !== indexToRemove));
    };

    const calculateTotal = () => {
        return cart.reduce((sum, item) => sum + item.price, 0);
    };

    const handleCheckout = () => {
        if (cart.length === 0) return;
        const itemsList = cart.map(i => i.name).join(', ');
        const total = calculateTotal();
        const message = `Hola, me interesa cotizar para mi evento: ${itemsList}. Total estimado: $${total}`;

        const whatsappUrl = `https://wa.me/52${contactInfo.phone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const scrollToCart = () => {
        const cartElement = document.getElementById('cart-section');
        if (cartElement) {
            cartElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="app-container">
            {/* HEADER */}
            <header className="header">
                <h1>{contactInfo.name}</h1>
                {cart.length >= 0 && (
                    <button className="mobile-cart-btn" onClick={scrollToCart}>
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        ${calculateTotal()}
                    </button>
                )}
                <p>Pedidos y Cotizaciones: <strong>{contactInfo.phone}</strong></p>
            </header>

            <main className="main-content">
                {/* CATEGORY TABS */}
                <div className="category-tabs-wrapper">
                    <div className="category-tabs" onWheel={(e) => {e.currentTarget.scrollLeft += e.deltaY;}}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* PRODUCT GRID */}
                <div className="product-grid">
                    {products
                        .filter(p => p.category === activeCategory)
                        .map(product => (
                            <div key={product.id} className="product-card">
                                <h3>{product.name}</h3>
                                <p className="desc">{product.description}</p>
                                <div className="price-row">
                                    <span className="price">${product.price}</span>
                                    <button onClick={() => addToCart(product)}>Agregar +</button>
                                </div>
                            </div>
                        ))}
                </div>
            </main>

            {/* SHOPPING CART SIDEBAR */}
            <aside className="cart-section" id="cart-section">
                <h2>Tu Cotización</h2>
                {cart.length === 0 ? (
                    <p className="empty-cart">Selecciona paquetes para comenzar.</p>
                ) : (
                    <>
                        <ul className="cart-list">
                            {cart.map((item, index) => (
                                <li key={index}>
                                    <span>{item.name}</span>
                                    <div className="cart-item-right">
                                        <span>${item.price}</span>
                                        <button onClick={() => removeFromCart(index)} className="remove-btn">x</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="total-box">
                            <h3>Total Estimado: ${calculateTotal()}</h3>
                            <p className="policy-text">*{contactInfo.policy}</p>
                            <button className="checkout-btn" onClick={handleCheckout}>
                                Enviar Pedido por WhatsApp
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}

export default App;
