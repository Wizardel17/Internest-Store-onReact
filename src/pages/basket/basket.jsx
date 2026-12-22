import './basket.css'
import { memo, useState, useEffect } from 'react'

function Cart
    ({
        products,
        deleteProducts,
        onProducts,
        page
    }) {
    
    const [form, setForm] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [city, setCity] = useState('')
    const [address, setAddress] = useState('')
    const [clickForm, setClickForm] = useState(false)
    const [sendForm, setSendForm] = useState(false)
    const phoneRegex = /^\+7\d{10}$/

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

    function submitForm(event) {
        event.preventDefault()

        if (name.length <=5 || !(email.includes('@')) || !(phoneRegex.test(phone)) || city.length <= 2 || address.length <= 8) {
            setClickForm(true)
            console.log(name, email, phone, city, address)
            return
        }

        reset()
        console.log(name, email, phone, city, address)
        setSendForm(true)
    }

    function checkCart() {
        const getCart = JSON.parse(localStorage.getItem('cartArray'))

        if (getCart.length === 0) {
            return
        }

        setForm(true)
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
                        <button className='cart__result__btn' onClick={checkCart}>Add an order</button>
                    </div>}
            {form 
                &&
            !sendForm
                &&
                <div className='order'>
                    <div className='order__titles'>
                        <button className='goCatalog' onClick={(() => setForm(false))}>Go to cart</button>
                        <h1 className='title'>Placing an order</h1>
                        <div className='subtitle'>Please, fill out the form to place an order</div>
                    </div>
                    <div>
                        <form action="" className='form' onSubmit={((event) => submitForm(event))}>
                            <div>
                                <label htmlFor="name">Name and last-name</label>
                                <input type="text" id='name' 
                                    placeholder='Mickhael Jakson' value={name} onChange={((event) => setName(event.target.value))} />
                                {clickForm && name.length <= 5 && <div>Bad name. More symbol</div>}
                            </div>
                            <div>
                                <label htmlFor="email">Email</label>
                                <input type="email" id='email' 
                                    placeholder='dog@email.com' value={email} onChange={((event) => setEmail(event.target.value))} />
                                {clickForm && !(email.includes('@')) && <div>No has @</div>}
                            </div>
                            <div>
                                <label htmlFor="phone">Number phone</label>
                                <input type='tel' id='phone' 
                                    placeholder='+7 (999) 123-45-67' value={phone} onChange={((event) => setPhone(event.target.value))} />
                                {clickForm && !(phoneRegex.test(phone)) && <div>Bad number phone</div>}
                            </div>
                            <div>
                                <label htmlFor="city">City</label>
                                <input type="text" id='city' 
                                    placeholder='Moscow' value={city} onChange={((event) => setCity(event.target.value))} />
                                {clickForm && city.length <= 2 && <div>Bad city</div>}
                            </div>
                            <div>
                                <label htmlFor="adress">Address</label>
                                <input type='text' id='address' 
                                    placeholder='Red Square, h. 1, ap. 2' value={address} onChange={((event) => setAddress(event.target.value))} />
                                {clickForm && address.length <= 8 && <div>Bad address</div>}
                            </div>
                            <button className='form__button'>Place an order</button>
                        </form>
                    </div>
                </div>}
            {form 
                && 
            !sendForm
                &&
                <div className='cart__result cart--1'>
                    <h2 className='cart__result__title'>Your order</h2>
                    {products.map((product) => {
                        return (
                            <div key={product.id} className='card__result'>
                                <img src={product.image} alt={`Image ${product.title}`} className='card__img card__result__img' />
                                <div className='card__information'>
                                    <div>{product.title}</div>
                                    <div className='card__information__quantity'>Quantity: {product.quantity}</div>
                                </div>
                                <div>${(product.price * product.quantity)}</div>
                            </div>
                        )
                    })}
                    <div>Goods ({products.length})</div>
                    <div className='resultSumma'>Result ${calculatePrice()}</div>
                </div>}
                {sendForm 
                    && 
                <div>
                    <h1>The order has been placed successfully</h1>
                    <button onClick={(() => page('catalog'))} className='goCatalog'>Go to catalog</button>
                </div>}
        </section>
    )
}

export default memo(Cart)