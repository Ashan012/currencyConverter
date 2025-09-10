import { useState } from "react";
import Box from "./components/box";

function App() {
  const [swap, setSwap] = useState(true);

  return (
    <>
      {/* {swap ? <Box placeholder="amoumt" /> : <Box placeholder="converted" />}

      <button onClick={() => setSwap((prev) => !prev)}>swap</button>
      {swap == false ? (
        <Box placeholder="amount" />
      ) : (
        <Box placeholder="converted" />
      )} */}
      <Box />
    </>
  );
}

export default App;
