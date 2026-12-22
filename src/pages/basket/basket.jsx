import './basket.css'
import { memo, useState } from 'react'

function Cart
    ({
        products,
        deleteProducts,
        onProducts,
        page
    }) {
    
    const [form, setForm] = useState(false)

    function plus(id) {
        if (typeof id !== 'number') {
            throw Error('Bad parametr')
        }

        onProducts((prev) => [...prev].map((product) => product.id === id ? {...product, quantity: product.quantity + 1} : product))
    }

    function minus(id) {
        if (typeof id !== 'number') {
            throw Error('Bad parametr')
        }
        
        onProducts((prev) => [...prev].map((product) => product.id === id ? {...product, quantity: product.quantity - 1} : product))
    }

    function reset() {
        onProducts((prev) => [...prev].map((product) => product.quantity >= 1 ? {...product, quantity: 0} : product))
    }

    function calculatePrice() {
        return products.reduce((acc, item) => acc += (item.quantity * item.price), 0)
    }

    return (
        <section className='cart'>
            {!form && <div className='cart__goods'>
                    <div className='cart__goods__wrapper'>
                        <div className='cart__goods__title'>
                            <h1 className='title'>Cart</h1>
                            <div className='subtitle'>Your goods are here</div>
                        </div>
                        <button className='cart__goods__reset' onClick={reset}>Reset cart</button>
                    </div>
                    <div className='cart__goods__cards'>
                        {products.length !== 0 ? products.map((product) => {
                            return (
                                <div className="card" key={product.id}>
                                    <img src={product.image} alt={`Photo ${product.title}`} className='card__img' />
                                    <div className='card__information'>
                                        <h3>{product.title}</h3>
                                        <div className='category'>{product.category}</div>
                                        <div className='rating'>Rating: {product.rating}</div>
                                        <div className={product.inStock ? 'card__inStock' : 'card__outStock'}>
                                            {product.inStock ? 'In stock' : 'Out of stock'}
                                        </div>
                                    </div>
                                    <div className='card__quantity'>
                                        <button className='card__quantity__btn' onClick={(() => minus(product.id))}>-</button>
                                        <span>{product.quantity}</span>
                                        <button className='card__quantity__btn' onClick={(() => plus(product.id))}>+</button>
                                    </div>
                                    <div className='card__summa'>
                                        ${product.price * product.quantity}
                                    </div>
                                    <button className='card__delete' onClick={(() => deleteProducts(product.id))}>Delete</button>
                                </div>  
                            )
                        }) : <div>
                                <div className='no-found'>Nothing was found</div>
                                <button className='goCatalog' onClick={(() => page('catalog'))}>Go to catalog</button>
                            </div>}
                    </div>
                </div>}
            {!form && <div className='cart__result'>
                        <h2 className='cart__result__title'>Result</h2>
                        <div className='cart__result__about'>
                            <div>Goods: {products.length}</div>
                            <div>Units of goods: {products.reduce((acc, item) => acc += item.quantity, 0)}</div>
                            <div>Result summa: ${calculatePrice()}</div>
                        </div>
                        <button className='cart__result__btn' onClick={(() => setForm(true))}>Add an order</button>
                    </div>}
            {form 
                && 
                <div className='order'>
                    <div>
                        <button onClick={(() => setForm(false))}>Go to cart</button>
                        <h1>Placing an order</h1>
                        <div>Please, fill out the form to place an order</div>
                    </div>
                    <div>
                        <form action="">
                            <div>
                                <label htmlFor="name">Name and last-name</label>
                                <input type="text" id='name' placeholder='Mickhael Jakson' />
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input type="email" id='email' placeholder='dog@email.com' />
                            </div>
                            <div>
                                <label htmlFor="phone">Number phone</label>
                                <input type='tel' id='phone' placeholder='+7 (999) 123-45-67' />
                            </div>
                            <div>
                                <label htmlFor="city">City</label>
                                <input type="text" id='city' placeholder='Moscow' />
                            </div>
                            <div>
                                <label htmlFor="name">Address</label>
                                <input type='text' id='address' placeholder='Red Square, h. 1, ap. 2' />
                            </div>
                        </form>
                    </div>
                </div>}
            {form 
                && 
                <div className='cart__result'>
                    <h2 className='cart__result__title'>Your order</h2>
                    {products.map((product) => {
                        return (
                            <div key={product.id} className='cart__result__card'>
                                <img src={product.image} alt={`Image ${product.title}`} />
                                <div className='card__information'>
                                    <div>{product.title}</div>
                                    <div>{product.quantity}</div>
                                </div>
                                <div>${(product.price * product.quantity)}</div>
                            </div>
                        )
                    })}
                    <div>Goods ({products.length})</div>
                    <div>Result ${calculatePrice()}</div>
                </div>}
        </section>
    )
}

export default memo(Cart)