// frontend/src/pages/GownListPage.tsx

import { useEffect, useState } from "react";
import { getGowns } from "../services/gownService";
import type { Gown } from "../models/Gown";
import { getGownImage } from "../assets/images/gownImages";

function GownListPage() {
    const [gowns, setGowns] = useState<Gown[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGowns = async () => {
            try {
                const data = await getGowns();
                setGowns(data);
            } catch {
                setError("We couldn't load the gown collection. Check your connection and try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchGowns();
    }, []);

    if (loading) {
        return (
            <div className="public-page">
                <div className="public-state" role="status" aria-live="polite">
                    <div className="public-state__spinner" aria-hidden="true" />
                    <p>Loading gowns…</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="public-page">
                <div className="public-state public-state--error" role="alert">
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="public-page">
            <header className="public-page__intro">
                <span className="site-eyebrow">Our collection</span>
                <h1>Available gowns</h1>
                <p>Explore the gowns currently available for your convocation.</p>
            </header>

            {gowns.length === 0 ? (
                <div className="public-state">
                    <p>No gowns available at the moment.</p>
                </div>
            ) : (
                <div className="gown-grid">
                    {gowns.map(gown => (
                        <div
                            key={gown.id}
                            className="public-product-card"
                        >
                            <div className="public-product-card__image">
                                <img
                                    src={getGownImage(gown.name)}
                                    alt={gown.name}
                                    loading="lazy"
                                    className="w-full h-full object-contain"
                                    onError={e => {
                                        // Fallback if image file is missing
                                        (e.currentTarget as HTMLImageElement).src =
                                            "https://placehold.co/400x300?text=No+Image";
                                    }}
                                />
                            </div>

                            <div className="public-product-card__body">
                                <h2 className="public-product-card__title">
                                    {gown.name}
                                </h2>
                                <div className="public-product-card__details">
                                    <span>
                                        Size: {gown.size}
                                    </span>
                                    <span>
                                        Color: {gown.color}
                                    </span>
                                    <span className="public-product-card__price">
                                        Price: {gown.price} €
                                    </span>
                                    <span>
                                        {gown.description}
                                    </span>
                                    <span className="public-product-card__deposit">
                                        Caution deposit: {gown.cautionDeposit} €
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default GownListPage;