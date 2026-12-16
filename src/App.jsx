import { useState } from 'react'
import Header from './components/Header'
import './App.css'

function App() {

  const [page, setPage] = useState('catalog')
  const [search, setSearch] = useState('')
  const [favorite, setFavorite] = useState(0)
  const [cart, setCart] = useState(0)

  return (
    <>
      < Header 
        activePage={page} 
        searchValue={search}
        cartCount={cart}
        favoriteCount={favorite}
        onNavigate={setPage}
        onSearch={setSearch}
         />
    </>
  )
}

export default App
