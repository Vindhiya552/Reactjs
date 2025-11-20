import { Fragment, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserComponents from './Components/UserComponents'
import Header from './Components/Header'
import Register from './Components/Register'
import Cartcount from './Components/Cartcount'
import Ternaryoperator from './Components/Ternaryoperator'
import SpreadOperator from './Components/SpreadOperator'
import Pagination from './Components/Pagination'

function App() {
  

  return (
    <>
      <div>
        
       {/* 
        <Ternaryoperator/>
       <SpreadOperator/>
       <Cartcount/>
        <Register />
       <UserComponents/>
        <Header/> 
         
          
         
          
      */}
        <Pagination/>
     
      </div>
     
      
    </>
    
  )
}

export default App
