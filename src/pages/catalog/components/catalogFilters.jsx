import { useState, useEffect } from 'react'
import './catalogFilters.css'

function Filters({ category }) {

  const [categoryArray, setCategory] = useState([])

  useEffect(() => {
    const result = []
    category.map((product) => {
      if (!(result.includes(product.category))) {
        result.push(product.category)
      }
    })

    setCategory(result)
  }, [])

  return (
    <div className='filters-sort'>
      <select name="" id="" className='sort__different sort'>
        <option value="highPrice">By high price</option>
        <option value="lowPrice">By low price</option>
        <option value="rating">By rating</option>
        <option value="A-Z">By name (A-Z)</option>
        <option value="Z-A">By name (Z-A)</option>
      </select>
      <select name="" id="" className='sort__category sort'>
       {categoryArray.map((category, index) => <option key={index} value={category}>{category}</option>)}
      </select>
    </div>
  )
}

export default Filters