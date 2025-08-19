import React from "react";

function Tinhtoan() {

  function cong(a: number, b: number): number {
    return a + b;
  }

  function tru(a: number, b: number): number {
    return a - b;
  }

  function nhan(a: number, b: number): number {
    return a * b;
  }

  function chia(a: number, b: number): number {
    return b !== 0 ? a / b : NaN;
  }

  const a = 10;
  const b = 10;

  return (
    <div>
      <h2>Danh sách kết quả</h2>
      <ul>
        <li>{a} + {b} = {cong(a, b)}</li>
        <li>{a} - {b} = {tru(a, b)}</li>
        <li>{a} * {b} = {nhan(a, b)}</li>
        <li>{a} / {b} = {chia(a, b)}</li>
      </ul>
    </div>
  );
}

export default Tinhtoan;
