function Filter({ filterGreased, setFilterGreased }) {
  return (
    <div className="field">
      <input
        type="checkbox"
        id="greased-filter"
        checked={filterGreased}
        onChange={() => setFilterGreased(!filterGreased)}
      />
      <label htmlFor="greased-filter">Greased Only</label>
    </div>
  );
}

export default Filter;