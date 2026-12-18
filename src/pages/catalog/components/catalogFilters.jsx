import './catalogFilters.css'

function Filters() {

  return (
    <div className='filters-sort'>
      <select name="" id="" className='sort'>
        <option value="highPrice">By high price</option>
        <option value="lowPrice">By low price</option>
        <option value="rating">By rating</option>
        <option value="A-Z">By name (A-Z)</option>
        <option value="Z-A">By name (Z-A)</option>
      </select>
    </div>
  )
}

export default Filters