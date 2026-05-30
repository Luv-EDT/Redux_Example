import { useState,useEffect } from "react";



function Test() {
    let [a, setA] = useState(null);
    console.log("hey2")
    function clicked() {
    setA(5);
    console.log(a)
    }

    let b = 2;

    useEffect(() => {
    console.log(a);
    b += 2;
    }, [a]);

    console.log(a, b);

  return (
    <div>
    <button className="border-black border-[2px]" onClick={clicked}>ClickME</button>
    <span>{a}</span>
    </div>
    
  )
}

export default Test



