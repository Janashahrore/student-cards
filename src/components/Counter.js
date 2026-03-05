import React from "react";

function Counter(props) {
  return (
    <button className="btn btn-primary mt-2" onClick={props.increment}  style={{background : "#76D2DB" , border: "black"}}>
      Click My
    </button>
  );
}

export default Counter;