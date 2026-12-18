import { useState, useEffect } from 'react'
import './catalogFilters.css'

function Filters
  ({ 
    category,
    funcDiff,
    funcCategory,
    funcStock,
    funcPrice 
  }) {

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

  function reset() {
    funcDiff('')
    funcCategory('')
    funcStock('')
    funcPrice('')
  }

  return (
    <div className='sort'>

      <select className='sort__different sort--def' onChange={((event) => funcDiff(event.target.value))}>
        <option value="highPrice">By high price</option>
        <option value="lowPrice">By low price</option>
        <option value="rating">By rating</option>
        <option value="A-Z">By name (A-Z)</option>
        <option value="Z-A">By name (Z-A)</option>
      </select>

      <select className='sort__category sort--def' onChange={((event) => funcCategory(event.target.value))}>
       {categoryArray.map((category, index) => <option key={index} value={category}>{category}</option>)}
      </select>

      <select className='sort__stock sort--def' onChange={((event) => funcStock(event.target.value))}>
       <option value="inStock">In stock</option>
       <option value="outOfStock">Out of stock</option>
      </select>

       <select className='sort__price sort--def' onChange={((event) => funcPrice(event.target.value))}>
        <option value="anyPrice">Any price</option>
        <option value="firstPrice">$0-100</option>
        <option value="secondPrice">$100-500</option>
        <option value="thirdPrice">$500-1500</option>
      </select>

      <button className='sort__button' onClick={reset}>Reset filters</button>
    </div>
  )
}

export default Filters