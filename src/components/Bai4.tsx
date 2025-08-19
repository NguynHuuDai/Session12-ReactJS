import React from "react";

type Props = { color: string };

function ColorBox({ color }: Props) {
  return (
    <div style={{ textAlign: "center", margin: 10 }}>
      <div
        style={{
          width: 200,
          height: 200,
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        Box
      </div>
      <div style={{  marginTop: 4,
          padding: "5px 9px",   
          border: "1px solid gray",
         
          display: "inline-block",
          borderRadius: "4px",   }}>
        {color}
      </div>
    </div>
  );
}

export default ColorBox;
