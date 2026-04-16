import { useState } from "react";

import "./App.css";
import Header from "../components/Header";
import PetButtons from "../components/PetButtons";
import PetPreview from "../components/PetPreview";

function App() {


  const [pet, setPet] = useState("Dog");

  return (
    <div className="app">
      <Header pet={pet} />
      <PetButtons setPet={setPet} />
      <PetPreview pet={pet} />
    </div>
  );
}

export default App;
