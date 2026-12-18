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
    <div className='sort'>

      <select name="" id="" className='sort__different sort--def'>
        <option value="highPrice">By high price</option>
        <option value="lowPrice">By low price</option>
        <option value="rating">By rating</option>
        <option value="A-Z">By name (A-Z)</option>
        <option value="Z-A">By name (Z-A)</option>
      </select>

      <select name="" id="" className='sort__category sort--def'>
       {categoryArray.map((category, index) => <option key={index} value={category}>{category}</option>)}
      </select>

      <select name="" id="" className='sort__stock sort--def'>
       <option value="inStock">In stock</option>
       <option value="outOfStock">Out of stock</option>
      </select>

       <select name="" id="" className='sort__price sort--def'>
        <option value="anyPrice">Any price</option>
        <option value="firstPrice">$0-100</option>
        <option value="secondPrice">$100-500</option>
        <option value="thirdPrice">$500-1000</option>
      </select>

      <button className='sort__button'>Reset filters</button>
    </div>
  )
}

export default Filters