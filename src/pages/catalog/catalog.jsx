import ProductCard from './components/productCard'

function Catalog
({
  items,
  funcFavorites,
  funcCart,
  funcProducts
  }) {
    return (
      <>
        < ProductCard 
            products={items}
            onFavorites={funcFavorites}
            onCart={funcCart}
            onProducts={funcProducts}
          />
      </>
    )
}

export default Catalog