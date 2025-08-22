import { useState } from "react";
import "semantic-ui-css/semantic.min.css";
import Nav from "./components/Nav";
import HogList from "./components/HogList";
import Filter from "./components/Controls/Filter";
import Sort from "./components/Controls/Sort";
import HogForm from "./components/Controls/HogForm";
import hogData from "./data/porkers_data";

function App() {
  const [hogs, setHogs] = useState(hogData);
  const [filterGreased, setFilterGreased] = useState(false);
  const [sortBy, setSortBy] = useState("");

  const addHog = (hog) => setHogs([...hogs, hog]);

  let displayedHogs = [...hogs];
  if (filterGreased) displayedHogs = displayedHogs.filter(h => h.greased);
  if (sortBy === "name") displayedHogs.sort((a,b) => a.name.localeCompare(b.name));
  if (sortBy === "weight") displayedHogs.sort((a,b) => a.weight - b.weight);

  return (
    <div className="ui container">
      <Nav />
      <div className="ui form">
        <Filter filterGreased={filterGreased} setFilterGreased={setFilterGreased} />
        <Sort sortBy={sortBy} setSortBy={setSortBy} />
        <HogForm addHog={addHog} />
      </div>
      <HogList hogs={displayedHogs} />
    </div>
  );
}

export default App;