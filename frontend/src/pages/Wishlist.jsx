
import { useState, useEffect } from "react";

function Wishlist({ token, onWishlistRemove }) {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    "https://trainonex-product-management.onrender.com/api/wishlist",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setWishlist(data.products || []);
                }
            } catch (error) {
                console.log("Wishlist error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, [token]);

    // Handle Remove from Wishlist
    const handleRemove = async (productId) => {
        if (!window.confirm("Are you sure you want to remove this product?")) {
            return;
        }
        try {
            const response = await fetch(
                `https://trainonex-product-management.onrender.com/api/wishlist/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (response.ok) {
                setWishlist((prev) =>
                    prev.filter((product) => product._id !== productId)
                );

                onWishlistRemove(productId);

                alert("Removed from Wishlist!");
            } else {
                alert(data.message || "Remove failed");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="content">
            <h1>My Wishlist</h1>
            <p>Manage your favourite products here.</p>

            {loading ? (
                <p>Loading wishlist...</p>
            ) : wishlist.length === 0 ? (
                <p>Your wishlist is empty.</p>
            ) : (
                <div className="product-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Sub Category</th>
                                <th>RAM / Type</th>
                                <th>Price</th>
                                <th>Quantity</th>

                            </tr>
                        </thead>

                        <tbody>
                            {wishlist.map((product) =>
                                product.variants.map((variant, index) => (
                                    <tr key={`${product._id}-${index}`}>
                                        <td>{index === 0 ? product.name : ""}</td>
                                        <td>{index === 0 ? product.subCategory?.name : ""}</td>
                                        <td>{variant.ram}</td>
                                        <td>₹{variant.price}</td>
                                        <td>{variant.quantity}</td>
                                        <td>
                                            <button
                                                className="remove-btn"
                                                onClick={() => handleRemove(product._id)}
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default Wishlist;
