import {useState} from 'react'

const Ternaryoperator = () => {

     const [userName,setUserName]=useState("Ram");
      const [userAge,setUserAge]=useState(6);

      const upname =()=>{
        //setUserName("Sam");
        userName =="Ram"? setUserName("Sam"):setUserName("Ram")
      }


        const upage =()=>{
        // setUserAge(1);
        userAge==6? setUserAge(1):setUserAge(6);
      }




  return (<>
 
    <h1>User Details</h1>
      <h3>{userName}</h3>
   <h3>{userAge}</h3>
   

   <button onClick={upname}>Update User Name</button>
   <button onClick={upage}>Update User Age</button>
  </>
    
  )
}

export default Ternaryoperator  
