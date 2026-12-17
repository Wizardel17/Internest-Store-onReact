import './productCard.css'
import { memo } from 'react'

function ProductCard
  ({
    products,
    favorites,
    cart,
    onCart,
    onFavorites,
    onProducts
    }) {

  function forCart(object) {

    onCart((prev) => { 
      const getItem = [...prev].find((product) => product.id === object.id)

      if (getItem) {
        return [...prev].map((product) => product.id === object.id ? {...product, quantity: product.quantity + 1} : product)
      }

      return [...prev, {...object, quantity: 1}]
    })
  }

  function forFavorites(id) {
    if (typeof id !== 'number') {
      return
    }

    onProducts((products) => [...products].map((favorite) => favorite.id === id ? {...favorite, isFavorite: !favorite.isFavorite}: favorite))
  }

  return (
    <section className='catalog'>
      <h1>Catalog</h1>
      <div className='product'>
        {products.length !== 0 
          ? 
        products.map((product) => {
        return (
          <div key={product.id} className='product__card'>

            <div className='product__card__other'>
              <div className={`stock ${product.inStock ? 'inStock' : 'outStock'}`}>
                {product.inStock ? 'In stock' : 'Out of stock'}
              </div>
              <svg
                className="product__card__favorite-icon" viewBox="0 0 24 24"
                fill={product.isFavorite ? 'red' : 'none'} stroke='currentColor' strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" onClick={(() => forFavorites(product.id))}>
                <path 
                  d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </div>

            <div className='product__card__main'>
              <img src={product.image} alt={`Image ${product.title}`} className='img' />
              <div className='product__card__category'>{product.category}</div>
              <h2 className='product__card__title'>{product.title}</h2>
              <div className='product__card__rating'>Rating: {product.rating}</div>
              <div className='product__card__price'>${product.price}</div>
              <button className='product__card__button' 
                disabled={!product.inStock}
                onClick={(() => { forCart(product) })}>Add to cart
              </button>
            </div>
        </div>
      )
    }) 
    : <h2 className='no-found'>Nothing was found</h2>}
      </div>
    </section>
  )
}

export default memo(ProductCard)