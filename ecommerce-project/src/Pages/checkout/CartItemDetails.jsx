import axios from 'axios'
import { useState } from "react"
import { formatMoney } from "../../Utils/money"
export function CartItemDetails({ cartItem, deleteCartItem, loadCart }) {
    const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);



    const updateQuantity = async () => {
        if (isUpdatingQuantity) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: Number(quantity)
            })
            await loadCart();
            setIsUpdatingQuantity(false);

        } else {
            setIsUpdatingQuantity(true);
        }
    }
    const updateQuantityTextbox = (event) => {
        setQuantity(event.target.value);
    }
    const updateQuantityInput = (event) => {
        const keyPressed = event.key;

        if (keyPressed === 'Enter') {
            updateQuantity();
        } else if (keyPressed === 'Escape') {
            setQuantity(cartItem.quantity)
            setIsUpdatingQuantity(false);
        }
    }

    return (
        <>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: {isUpdatingQuantity ? <input type="text" className="quantity-textbox" value={quantity} onChange={updateQuantityTextbox} onKeyDown={updateQuantityInput} /> : <span className="quantity-label">{cartItem.quantity}</span>}


                    </span>
                    <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                        Delete
                    </span>
                </div>
            </div>
        </>
    )
}
