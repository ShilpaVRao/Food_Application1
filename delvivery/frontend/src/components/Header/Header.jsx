import React from 'react'
import './Header.css'

const Header = () => {

  const scrollToMenu = () => {
    const element = document.getElementById('food-display');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Order your favourite food here</h2>
            <p>Great food doesn’t have to come with long waits or crowded tables. With just a few taps, we bring the finest flavors from your favorite restaurants straight to your doorstep—fast, fresh, and full of love.</p>
            <button onClick={scrollToMenu}>View Menu</button>
        </div>
    </div>
  )
}

export default Header
