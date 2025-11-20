import {useState,useEffect} from 'react'

const Pagination = () => {

const [data,setdata]=useState([])

const [loading,setloading]=useState(true)

const [currentPage,setCurrentPage]= useState(1);

const [postPerPage,setPostperPage]= useState(10);



// Fetch data from API

useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setdata(data);
      
      setloading(false); 
    } catch (err) {
      console.error("Error fetching:", err);
    } 
  };

  fetchData();
}, []);

const indexofLastPost =currentPage*postPerPage
const indexofFirsttPost =indexofLastPost-postPerPage
const currentPost =data.slice(indexofFirsttPost,indexofLastPost)

 const totalpages =Math.ceil(data.length/postPerPage);

const paginate =(page)=>setCurrentPage(page)

if(loading)return <p>Loading......</p>;
  return (
   <>
   <h2>Pagination</h2>
   <ul>
    
    {currentPost.map((post)=>(
        <li key={post.id}>{post.id}-{post.title}</li>
    ))}
   </ul>
   <div className="pagination">
<button onClick={()=>paginate(1)}>First</button>
<button disabled={currentPage==1}
onClick={()=>paginate(currentPage-1)}>Previous</button>

{
    new Array( totalpages ).fill(0).map((_,index)=>{
        return(
            <button className={currentPage===index+1? "active":""}
            onClick={()=>paginate(index+1)}
            key={index+1}>
             {index+1}
            </button>

        );

    })
}

<button disabled={currentPage==totalpages} 
 onClick={()=>paginate(currentPage+1)}>Next</button>
<button onClick={()=>paginate(totalpages)}>Last</button>
   </div>
   </>
  )
}

export default Pagination
