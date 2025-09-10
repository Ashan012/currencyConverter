import React, { useState, useEffect } from "react";

const Box = () => {
  const [data, setData] = useState({});
  const [currency, setCurrency] = useState("pkr");
  const [convertedCurrency, setConvertedCurrency] = useState("usd");
  const [inputVal, setInputval] = useState(1);
  const [convertVal, setConvertVal] = useState();
  let [objkeys, setObjKeys] = useState([]);

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => setData(res[currency]));

    let val = data[convertedCurrency] * inputVal;
    setConvertVal(val);
  }, [currency, convertedCurrency, convertVal, inputVal]);

  setTimeout(() => {
    setObjKeys(Object.keys(data));
    console.log(objkeys);
  }, 1000);
  return (
    <div>
      <input
        type="number"
        placeholder="amount"
        value={inputVal}
        onChange={(e) => setInputval(e.target.value)}
      />
      <select onChange={(e) => setCurrency(e.target.value)}>
        {objkeys.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>
      <br />
      <br />
      <input
        type="text"
        placeholder="converted"
        readOnly
        value={convertVal || 0}
      />
      <select onChange={(e) => setConvertedCurrency(e.target.value)}>
        {objkeys.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>
      {/* <button onClick={converter}>convert</button> */}
    </div>
  );
};

export default Box;
