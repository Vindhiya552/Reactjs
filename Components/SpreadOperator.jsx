import React, { useState } from 'react'

const SpreadOperator = () => {

const [user,setUser]=useState({name:"Ram",age:23})
    function changename(e){
//   alert(e.target.value)

const userStateObj ={...user}
userStateObj.name =e.target.value
setUser(userStateObj)
}

function changeage(e){
    //  alert(e.target.value)

    const userStateObjage ={...user}
userStateObjage.age =e.target.value
setUser(userStateObjage)
}
  return (
    <>

    <h2>
        {user.name},{user.age}
    </h2>
    <form>
       
        <input type="text" placeholder='Enter User Name ' onChange={changename}/>
        

         <input type="text" placeholder='Enter User Age' onChange={changeage}/>
       
    </form>
    </>
  )
}

export default SpreadOperator
