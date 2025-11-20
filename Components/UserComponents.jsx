import React from 'react'

const UserComponents = () => {

  // dynamic color change

  let customcolor ="code";
  const isLoggedIn =true;
  const greeting =isLoggedIn? <p>Welcome Back!</p>:<p>Please LogIn</p>
  const items =["1","2","3","4","5"]
  return (
    <div>
      <h1>hii</h1>
      {/* Javascript Expression in jsx */}
      <p className={customcolor} style={{fontSize:"30px",fontStyle:"italic"}}>12+98={12+98}
      </p>

      {/* Jsx with Conditional Rendering */}
     {greeting}

     {/* Jsx with List */}
<ul>
 {items.map((item,index)=>( <li key={index}>{item}</li>))}
</ul>
    </div>
  )
}

export default UserComponents
