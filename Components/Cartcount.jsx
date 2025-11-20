import React, { useState } from 'react'

const Cartcount = () => {

    const  [count, setCartCount]= useState(0)
    const oncountincrease =()=>setCartCount(count+1)
     const oncountdeincrease =()=>setCartCount(count-1)
  return (<>
  <div className='cartsty'>
      <h1>Number of items in the cart : {count}</h1>
      <button className='btn1' onClick={oncountincrease}> Add to Cart</button> <br/>
        <button className='btn2' onClick={oncountdeincrease}> Remove to Cart</button>
    </div>
  </>
    
  )
}

export default Cartcount
