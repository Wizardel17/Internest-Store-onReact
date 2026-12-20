import './basket.css'
import { memo } from 'react'

function Cart
({
    products,
    deleteProducts,
    onProducts,
    page
    }) {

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

    return (
        <section className='cart'>
            <div className='cart__goods'>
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
            </div>
            <div className='cart__result'>
                    <h2 className='cart__result__title'>Result</h2>
                    <div className='cart__result__about'>
                        <div>Goods: {products.length}</div>
                        <div>Units of goods: {products.reduce((acc, item) => acc += item.quantity, 0)}</div>
                        <div>Result summa: ${products.reduce((acc, item) => acc += (item.quantity * item.price), 0)}</div>
                    </div>
                    <button className='cart__result__btn'>Add an order</button>
            </div>
        </section>
    )
}

export default memo(Cart)