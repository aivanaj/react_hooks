import { useEffect, useState } from "react";

function SampleUseEffect() {
  const [resorceType, setResourceType] = useState(0);
  const [items, setItems ] = useState(0);
useEffect(()=>{
fetch(`https://jsonplaceholder.typicode.com/${resorceType}`).then(data => data.json()).then(json=>setItems(json));
},[resorceType])

  return (
    <div className="App" >
      <h4>Sample Use Effect</h4>
      <WindowWidth/>
      <button style={{margin:'1rem',}} onClick={() => setResourceType("posts")}>Posts</button>
      <button style={{margin:'1rem',}} onClick={() => setResourceType("users")}>Users</button>
      <button style={{margin:'1rem',}} onClick={() => setResourceType("comments")}>Comments</button>
     <div>{resorceType}</div> 

     {items.map(item=> {
        return <div key={item.id}>{item.name?item.name:item.title}</div>
 } )}
    </div>
  );
}

export function WindowWidth () {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(()=>{
        function updateWindowWidth () {
            setWindowWidth(window.innerWidth)
        }
        window.addEventListener("resize", updateWindowWidth);
        return()=>window.removeEventListener("resize");
    },[]
    )
    return(
        <div>{windowWidth}</div>
    )
}

export default SampleUseEffect;
