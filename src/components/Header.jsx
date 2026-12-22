import './Header.css';

function Header({
  activePage,
  cartCount ,
  favoriteCount,
  searchValue,
  onNavigate,
  onSearch
}) {
  return (
    <header className="header">
      <div className="header__logo">
        <span className="header__logo-icon">S</span>
        <span>Shoply</span>
      </div>

      <nav className="header__nav">
        <button
          className={`header__nav-link ${activePage === 'catalog' ? 'active' : ''}`}
          onClick={() => onNavigate('catalog')}
        >
          Catalog
        </button>

        <button
          className={`header__nav-link ${activePage === 'favorites' ? 'active' : ''}`}
          onClick={() => onNavigate('favorites')}
        >
          Favorites
        </button>

        <button
          className={`header__nav-link ${activePage === 'cart' ? 'active' : ''}`}
          onClick={() => onNavigate('cart')}
        >
          Cart
        </button>
      </nav>

      <div className="header__search">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <input
          type="text"
          placeholder="Search products..."
          value={searchValue}
          onChange={((event) => onSearch(event.target.value))}
        />
      </div>

      <div className="header__actions">
        <button
          className="header__icon-button"
          aria-label="Favorites"
          onClick={() => onNavigate('favorites')}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>

          <span className="header__counter">{favoriteCount}</span>
        </button>

        <button
          className="header__icon-button"
          aria-label="Cart"
          onClick={() => onNavigate('cart')}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M2 3h2l2.7 12.5a2 2 0 0 0 2 1.5h9.5a2 2 0 0 0 1.9-1.4L22 7H5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="21" r="1" fill="currentColor" />
            <circle cx="19" cy="21" r="1" fill="currentColor" />
          </svg>

          <span className="header__counter">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
