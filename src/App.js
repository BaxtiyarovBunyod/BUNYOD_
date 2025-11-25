import { useState } from "react";

function App() {
  const [matn, setMatn] = useState("Assalomu alaykum");
  

  function matnniAlmashtir() {
    
    if (matn === "Assalomu alaykum") {
      setMatn("Xush kelibsiz!");
    } else {
      setMatn("Assalomu alaykum");
    }
  }
  const [rang, setRang] = useState("blue");
  function rangniAlmashtir() {
    setRang(rang === "blue" ? "red" : "blue")
  }
      const [name , newname]= useState("Frontend dasturchi")
    const ozgartr = () => {
        ozgartr("React developer")
    }
    const bbb = () =>{
      bbb("JavaScript developer")
    }
  return (
    <div style={{backgroundColor:rang, padding:"40px"}}>
      <h1>{matn}</h1>
      <button onClick={matnniAlmashtir}>Matnni almashtir</button>
      <button onClick={rangniAlmashtir}>Rangni Almashtir</button>
      <button onClick={ozgartr}>bos</button>
      <button onClick={bbb}>bos 2</button>
    </div>
  );
}


export default App;

