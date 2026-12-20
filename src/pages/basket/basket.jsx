function Cart
({
    products
    }) {
    return (
        <section className='cart'>
            <div className='cart__goods'>
                <div></div>
                <div className='cart__goods__cards'>
                    {products.map((product) => {
                        return (
                            <div className="card" key={product.id}>
                                <img src={product.image} alt={`Photo ${product.title}`} />
                                <div className='card__information'>
                                    <h3>{product.title}</h3>
                                    <div>{product.category}</div>
                                    <div>Rating: {product.rating}</div>
                                    <div>{product.inStock ? 'In stock' : 'Out of stock'}</div>
                                </div>
                                <div className='card__quantity'>
                                    <button>-</button>
                                    <div>{product.quantity}</div>
                                    <button>+</button>
                                </div>
                                <div>
                                    ${product.price * product.quantity}
                                </div>
                                <button className='card__delete'>Delete</button>
                            </div>  
                        )
                    })}
                </div>
            </div>
            <div className='cart__result'>

            </div>
        </section>
    )
}

export default Cart