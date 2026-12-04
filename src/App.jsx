import {useState} from "react"; 
function Header(props) {
  return( <div >
    <h1>به سایت من خوش آمدید</h1>
    <p>{props.name}</p>
  <p>{props.age}سن:</p>
   <p>{props.city}شهر:</p>

  </div>
    
);
  }


function Footer() {
      return(
    <p>Copy Right 121321</p>);
  }
   
    
  
   
  
  function App() {
    const [count,setCount]=useState(0);
    const [name,setName]=useState("");
    const[age,setAge]=useState(0);
    let message="";
   if (age === 0) {
  message = "";
}
else if (age > 0 && age <= 120) {
  message = "سن شما " + age + " سال است";
}
else {
  message = "سن وارد شده صحیح نیست";
}
    return (
    <div>
<Header name="Shayan" age="48" city="Brandenburg"/>
<div><h1>Counter</h1></div>
<p>{count}</p>
<button onClick={() => setCount(count+1)}>+</button><br />
<button onClick={() => setCount(count-1)}>-</button><br />
<button onClick={() => setCount(0)}>Reset</button><br />
<p>نام</p>
<input type="text" onChange={(e)=>setName(e.target.value)} /><br />
<p>سن</p>
<input type="number" min="0" max="120" value={age} onChange={(e)=>setAge(Number(e.target.value))} />
<p>درود{name}</p><br />
  <p>{message}</p>


<Footer />
    </div>
   ) ;  } 

 
  






export default App;
    
  
  





