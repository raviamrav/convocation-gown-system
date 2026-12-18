// frontend/src/pages/OrderPage.tsx

import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { getGowns } from "../services/gownService";
import { submitOrder } from "../services/orderService";
import type { Gown } from "../models/Gown";
import { getGownImage } from "../assets/images/gownImages";

interface CartItem {
    gownId: number;
    gownName: string;
    gownImage: string;
    quantity: number;
}

function OrderPage() {
    const [gowns, setGowns] = useState<Gown[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [deliveryDate, setDeliveryDate] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        const fetchGowns = async () => {
            try {
                const data = await getGowns();
                setGowns(data);
            } catch {
                setError("We couldn't load the gowns for your order. Check your connection and try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchGowns();
    }, []);

    const addToCart = (gown: Gown) => {
        setCart(prev => {
            const exists = prev.find(item => item.gownId === gown.id);
            if (exists) {
                return prev.map(item =>
                    item.gownId === gown.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [
                ...prev,
                {
                    gownId: gown.id,
                    gownName: gown.name,
                    gownImage: getGownImage(gown.name),
                    quantity: 1,
                },
            ];
        });
    };

    const removeFromCart = (gownId: number) => {
        setCart(prev => prev.filter(item => item.gownId !== gownId));
    };

    const updateQuantity = (gownId: number, quantity: number) => {
        if (quantity < 1) return;
        setCart(prev =>
            prev.map(item => item.gownId === gownId ? { ...item, quantity } : item)
        );
    };

    const cartTotal = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (cart.length === 0) {
            setError("Your cart is empty. Please add at least one gown.");
            return;
        }

        try {
            setSubmitting(true);
            setError(null);

            await submitOrder({
                customerName: name,
                email,
                phone,
                deliveryDate: new Date(deliveryDate).toISOString(),
                items: cart.map(item => ({
                    gownId: item.gownId,
                    quantity: item.quantity,
                })),
            });

            setSuccess("🎉 Order submitted successfully!");
            setName(""); setEmail(""); setPhone(""); setDeliveryDate("");
            setCart([]);
        } catch {
            setError("Failed to submit order. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="public-page order-page">
            <header className="public-page__intro">
                <span className="site-eyebrow">Reservation</span>
                <h1>Place your gown order</h1>
                <p>Choose your gowns, add them to your order, and share your details.</p>
            </header>

            {error && (
                <div className="public-alert public-alert--error" role="alert">
                    {error}
                </div>
            )}
            {success && (
                <div className="public-alert public-alert--success" role="status">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <section className="order-page__section">
                    <h2 className="order-page__section-title">Your details</h2>
                    <div className="order-page__form-grid">
                        <label className="public-sr-only" htmlFor="customerName">Full name</label>
                        <input
                            id="customerName"
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                            className="public-input"
                        />
                        <label className="public-sr-only" htmlFor="customerEmail">Email address</label>
                        <input
                            id="customerEmail"
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="public-input"
                        />
                        <label className="public-sr-only" htmlFor="customerPhone">Phone number</label>
                        <input
                            id="customerPhone"
                            type="tel"
                            placeholder="Phone Number"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            required
                            className="public-input"
                        />
                        <div>
                            <label className="public-sr-only" htmlFor="deliveryDate">Convocation date</label>
                            <input
                                id="deliveryDate"
                                type="date"
                                value={deliveryDate}
                                onChange={e => setDeliveryDate(e.target.value)}
                                required
                                className="public-input"
                            />
                        </div>
                    </div>
                </section>

                <section className="order-page__section">
                    <h2 className="order-page__section-title">Available gowns</h2>
                    {loading ? (
                        <div className="public-state" role="status" aria-live="polite">
                            <div className="public-state__spinner" aria-hidden="true" />
                            <p>Loading gowns…</p>
                        </div>
                    ) : gowns.length === 0 ? (
                        <div className="public-state">
                            <p>No gowns available at the moment.</p>
                        </div>
                    ) : (
                        <div className="order-page__gowns">
                            {gowns.map(gown => (
                                <article key={gown.id} className="public-product-card order-page__gown-card">
                                    <div className="public-product-card__image">
                                        <img
                                            src={getGownImage(gown.name)}
                                            alt={gown.name}
                                            loading="lazy"
                                            onError={e => {
                                                (e.currentTarget as HTMLImageElement).src =
                                                    "https://placehold.co/400x300?text=No+Image";
                                            }}
                                        />
                                    </div>
                                    <div className="public-product-card__body">
                                        <h3 className="public-product-card__title">{gown.name}</h3>
                                        <div className="public-product-card__details">
                                            <span>Size: {gown.size}</span>
                                            <span>Color: {gown.color}</span>
                                            <span className="public-product-card__price">Price: {gown.price} €</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => addToCart(gown)}
                                            className="order-page__add"
                                        >
                                            Add to cart
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <section className="order-page__section">
                    <h2 className="order-page__section-title">
                        Your order{" "}
                        {cartTotal > 0 && (
                            <span className="order-page__cart-count">
                                ({cartTotal} item{cartTotal !== 1 ? "s" : ""})
                            </span>
                        )}
                    </h2>

                    {cart.length === 0 ? (
                        <p className="order-page__cart-empty">Your cart is empty. Add gowns above.</p>
                    ) : (
                        <div className="order-page__cart-list">
                            {cart.map(item => (
                                <div key={item.gownId} className="order-page__cart-item">
                                    <img
                                        src={item.gownImage}
                                        alt=""
                                        className="order-page__cart-image"
                                        onError={e => {
                                            (e.currentTarget as HTMLImageElement).src =
                                                "https://placehold.co/100x100?text=?";
                                        }}
                                    />
                                    <p className="order-page__cart-name">{item.gownName}</p>
                                    <div className="order-page__quantity" aria-label={`Quantity for ${item.gownName}`}>
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(item.gownId, item.quantity - 1)}
                                            aria-label={`Decrease ${item.gownName} quantity`}
                                        >
                                            −
                                        </button>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            min="1"
                                            max="99"
                                            aria-label={`${item.gownName} quantity`}
                                            onChange={e => {
                                                const val = parseInt(e.target.value);
                                                if (!isNaN(val)) {
                                                    updateQuantity(item.gownId, val);
                                                }
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(item.gownId, item.quantity + 1)}
                                            aria-label={`Increase ${item.gownName} quantity`}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(item.gownId)}
                                        className="order-page__remove"
                                        aria-label={`Remove ${item.gownName}`}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <button
                    type="submit"
                    disabled={submitting}
                    className="order-page__submit"
                >
                    {submitting ? "Submitting…" : "Submit Order"}
                </button>
            </form>
        </div>
    );
}

export default OrderPage;