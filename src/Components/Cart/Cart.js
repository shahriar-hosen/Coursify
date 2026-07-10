import React from "react";

const Cart = (props) => {
    const itemPrice = props.cart.reduce(
        (total, current) => total + Number(current.price),
        0
    );
    return (
        <div style={{ paddingLeft: "20px" }} className="text-start">
            <h2>Cart details</h2>

            <h4>Items added: {props.cart.length}</h4>

            <h4>
                Item price: ${itemPrice.toFixed(2)}
            </h4>
        </div>
    );
};

export default Cart;