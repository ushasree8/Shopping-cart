function Cart({
  cart,
  total,
  removeItem,
  setCheckout
}) {
  return (
    <div className="cart">
      <h2 style={{ fontFamily: "Goudy Old Style" }}>Shopping Cart🛍</h2>

      {cart.length === 0 ? (
        <h3 style={{ fontFamily: "Goudy Old Style" }}>No Products Selected</h3>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              className="cart-item"
            >
              <span>
                {item.name}
              </span>

              <span>
                ₹ {item.price}
              </span>

              <button
                onClick={() =>
                  removeItem(index)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h3 style={{ fontFamily: "Goudy Old Style" }}>Total Amount : ₹ {total}</h3>

          <button
            onClick={() =>
              setCheckout(true)
            }
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;