import { useState, useEffect, useMemo, useCallback } from 'react'
import Header from './components/Header'
import Catalog from './pages/catalog/catalog'
import Cart from './pages/basket/basket'
import Favorites from './pages/favorites/favorites'
import './App.css'

const products = [
  {
    id: 1,
    title: 'iPhone 16 Pro',
    price: 1199,
    category: 'Smartphones',
    rating: 4.9,
    image: 'https://placehold.co/600x400?text=iPhone+16+Pro',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 2,
    title: 'Samsung Galaxy S25',
    price: 999,
    category: 'Smartphones',
    rating: 4.8,
    image: 'https://placehold.co/600x400?text=Galaxy+S25',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 3,
    title: 'Google Pixel 9',
    price: 799,
    category: 'Smartphones',
    rating: 4.7,
    image: 'https://placehold.co/600x400?text=Pixel+9',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 4,
    title: 'MacBook Air M3',
    price: 1299,
    category: 'Laptops',
    rating: 4.9,
    image: 'https://placehold.co/600x400?text=MacBook+Air',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 5,
    title: 'Dell XPS 15',
    price: 1599,
    category: 'Laptops',
    rating: 4.8,
    image: 'https://placehold.co/600x400?text=Dell+XPS+15',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 6,
    title: 'ASUS Zenbook 14',
    price: 1099,
    category: 'Laptops',
    rating: 4.6,
    image: 'https://placehold.co/600x400?text=ASUS+Zenbook',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 7,
    title: 'Sony WH-1000XM5',
    price: 349,
    category: 'Headphones',
    rating: 4.9,
    image: 'https://placehold.co/600x400?text=Sony+Headphones',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 8,
    title: 'AirPods Pro 2',
    price: 249,
    category: 'Headphones',
    rating: 4.8,
    image: 'https://placehold.co/600x400?text=AirPods+Pro+2',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 9,
    title: 'JBL Tune 770NC',
    price: 129,
    category: 'Headphones',
    rating: 4.5,
    image: 'https://placehold.co/600x400?text=JBL+Tune+770NC',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 10,
    title: 'Apple Watch Series 10',
    price: 399,
    category: 'Smartwatches',
    rating: 4.8,
    image: 'https://placehold.co/600x400?text=Apple+Watch',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 11,
    title: 'Samsung Galaxy Watch 7',
    price: 299,
    category: 'Smartwatches',
    rating: 4.6,
    image: 'https://placehold.co/600x400?text=Galaxy+Watch',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 12,
    title: 'Xiaomi Smart Band 9',
    price: 49,
    category: 'Smartwatches',
    rating: 4.4,
    image: 'https://placehold.co/600x400?text=Xiaomi+Band',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 13,
    title: 'iPad Air M2',
    price: 699,
    category: 'Tablets',
    rating: 4.8,
    image: 'https://placehold.co/600x400?text=iPad+Air',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 14,
    title: 'Samsung Galaxy Tab S10',
    price: 849,
    category: 'Tablets',
    rating: 4.7,
    image: 'https://placehold.co/600x400?text=Galaxy+Tab',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 15,
    title: 'Xiaomi Pad 7',
    price: 399,
    category: 'Tablets',
    rating: 4.5,
    image: 'https://placehold.co/600x400?text=Xiaomi+Pad',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 16,
    title: 'Logitech MX Master 3S',
    price: 99,
    category: 'Accessories',
    rating: 4.9,
    image: 'https://placehold.co/600x400?text=Logitech+Mouse',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 17,
    title: 'Keychron K2 Pro',
    price: 119,
    category: 'Accessories',
    rating: 4.7,
    image: 'https://placehold.co/600x400?text=Keychron+K2',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 18,
    title: 'Anker 737 Power Bank',
    price: 89,
    category: 'Accessories',
    rating: 4.6,
    image: 'https://placehold.co/600x400?text=Anker+PowerBank',
    inStock: false,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 19,
    title: 'Sony PlayStation 5',
    price: 499,
    category: 'Gaming',
    rating: 4.9,
    image: 'https://placehold.co/600x400?text=PlayStation+5',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
  {
    id: 20,
    title: 'Xbox Wireless Controller',
    price: 59,
    category: 'Gaming',
    rating: 4.7,
    image: 'https://placehold.co/600x400?text=Xbox+Controller',
    inStock: true,
    quantity: 0,
    isFavorite: false
  },
];

const sorted = {
  'lowPrice': ((a, b) => a.price - b.price),
  'highPrice': ((a, b) => b.price - a.price),
  'rating': ((a, b) => b.rating - a.rating),
  'A-Z': ((a, b) => a.title.localeCompare(b.title)),
  'Z-A': ((a, b) => b.title.localeCompare(a.title)),
  'inStock': ((product) => product.inStock),
  'outOfStock': ((product) => !product.inStock),
  'firstPrice': ((product) => product.price >= 0 && product.price <= 100),
  'secondPrice': ((product) => product.price >= 100 && product.price <= 500),
  'thirdPrice': ((product) => product.price >= 500 && product.price <= 1500)
}

function App() {

  const [page, setPage] = useState('catalog')
  const [search, setSearch] = useState('')

  const [favorite, setFavorite] = useState(0)
  const [cart, setCart] = useState(0)

  const [productsArray, setProductsArray] = useState(JSON.parse(localStorage.getItem('products')) ?? products)
  const [cartArray, setCartArray] = useState(JSON.parse(localStorage.getItem('cartArray')) ?? [])
  const [favoritesArray, setFavoritesArray] = useState(JSON.parse(localStorage.getItem('favoritesArray')) ?? [])

  const [sortDifferent, setSortDifferent] = useState('')
  const [sortCategory, setSortCategory] = useState('')
  const [sortStock, setSortStock] = useState('')
  const [sortPrice, setSortPrice] = useState('')

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(productsArray))
    setFavoritesArray(() => productsArray.filter((product) => product.isFavorite))
    setCartArray(() => productsArray.filter((product) => product.quantity >= 1))
  }, [productsArray])

  useEffect(() => {
    localStorage.setItem('cartArray', JSON.stringify(cartArray))
    setCart((() => cartArray.reduce((acc, item) => acc += item.quantity, 0)))
  }, [cartArray])

  useEffect(() => {
    localStorage.setItem('favoritesArray', JSON.stringify(favoritesArray))
    setFavorite(favoritesArray.length)
  }, [favoritesArray])

  const deleteGood = useCallback((id) => {
    if (typeof id !== 'number') {
      throw Error('Bad parametr')
    }
    setCartArray((prev) => [...prev].filter((product) => product.id !== id))
    setProductsArray((prev) => [...prev].map((product) => product.id === id ? {...product, quantity: 0} : product))
  }, [])

  const result = useMemo(() => {
    let array = [...productsArray]

    if (page === 'catalog') {
      array = productsArray.filter((product) => product.title.toLowerCase().includes((search.toLowerCase())))
    }

    if (page === 'favorites') {
      return favoritesArray.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()))
    }

    if (page === 'cart') {
      return cartArray.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()))
    }

    if (sortDifferent !== '') {
      array = array.sort(sorted[sortDifferent])
    }

    if (sortCategory !== '') {
      array = array.filter((product) => product.category === sortCategory)
    }

    if (sortStock !== '') {
      array = array.filter(sorted[sortStock])
    }

    if (sortPrice !== '') {
      array = array.filter(sorted[sortPrice])
    }

    return array
  }, [productsArray, cartArray, search, page, sortDifferent, sortCategory, sortPrice, sortStock])

  return (
    <main>
      < Header 
        activePage={page} 
        searchValue={search}
        cartCount={cart}
        favoriteCount={favorite}
        onNavigate={setPage}
        onSearch={setSearch}
      />

      <div className="container">
        {page === 'catalog' 
          ? < Catalog 
              items={result}
              funcProducts={setProductsArray}
              funcDiff={setSortDifferent}
              funcCategory={setSortCategory}
              funcStock={setSortStock}
              funcPrice={setSortPrice}
            /> 
          : page === 'cart'
          ? < Cart 
              products={result}
              deleteProducts={deleteGood}
              onProducts={setProductsArray}
              page={setPage}
            /> 
          : page === 'favorites'
          ? < Favorites 
              products={result}
              onProducts={setProductsArray}
              onPage={setPage}
            />
          : null}
      </div>
    </main>
  )
}

export default App
