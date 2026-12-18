import ProductCard from './components/productCard'
import Filters from './components/catalogFilters'
import { memo } from 'react'
import './catalog.css'

function Catalog
({
  items,
  funcFavorites,
  funcCart,
  funcProducts,
  funcDiff,
  funcCategory,
  funcStock,
  funcPrice
  }) {
    return (
      <>
        <h1>Catalog</h1>
        < Filters 
            category={items}
            funcDiff={funcDiff}
            funcCategory={funcCategory}
            funcStock={funcStock}
            funcPrice ={funcPrice}
        />
        < ProductCard 
            products={items}
            onFavorites={funcFavorites}
            onCart={funcCart}
            onProducts={funcProducts}
        />
      </>
    )
}

export default memo(Catalog)