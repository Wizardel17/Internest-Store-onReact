import ProductCard from "../catalog/components/productCard";
import './favorites.css'

function Favorites
    ({
        products,
        onProducts,
        onPage
    }) {
   
    return (
        <div className='favorites'>
            <button className='goCatalog' onClick={(() => onPage('catalog'))}>Go to catalog</button>
            < ProductCard
                products={products}
                onProducts={onProducts}
            />
        </div>
    )
}

export default Favorites
