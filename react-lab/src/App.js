import React from "react";
import Counter from "./components/Counter";
import FetchUsers from "./components/FetchUsers";
import ReduxCounter from "./components/ReduxCounter";
import UseRefDemo from "./components/UseRefDemo";

function App() {
  return (
    <div>
      <Counter />
      <FetchUsers />
      <ReduxCounter />
      <UseRefDemo />
    </div>
  );
}

export default App;
