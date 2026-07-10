function ProductList({ products, addToCart }) {
  return (
    <>
      <h3 style={{ fontFamily: "Goudy Old Style" }}> Products</h3>

      <div className="product-container">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img
              src={item.image}
              width="180"
              height="150"
            />

            <h3>{item.name}</h3>

            <p>₹ {item.price}</p>

            <button
              onClick={() =>
                addToCart(item)
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;