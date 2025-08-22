import { useState } from "react";

function HogForm({ addHog }) {
  const [newHog, setNewHog] = useState({
    name: "",
    specialty: "",
    greased: false,
    weight: "",
    highestMedalAchieved: "",
    image: ""
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setNewHog({ ...newHog, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    addHog({ ...newHog, weight: Number(newHog.weight) });
    setNewHog({
      name: "",
      specialty: "",
      greased: false,
      weight: "",
      highestMedalAchieved: "",
      image: ""
    });
  }

  return (
    <form className="ui form" onSubmit={handleSubmit}>
      <h4>Add a New Hog</h4>

      <label htmlFor="hog-name">Name</label>
      <input id="hog-name" name="name" value={newHog.name} onChange={handleChange} />

      <label htmlFor="hog-specialty">Specialty</label>
      <input id="hog-specialty" name="specialty" value={newHog.specialty} onChange={handleChange} />

      <label htmlFor="hog-greased">Greased</label>
      <input id="hog-greased" type="checkbox" name="greased" checked={newHog.greased} onChange={handleChange} />

      <label htmlFor="hog-weight">Weight</label>
      <input id="hog-weight" type="number" name="weight" value={newHog.weight} onChange={handleChange} />

      <label htmlFor="hog-medal">Medal</label>
      <input id="hog-medal" name="highestMedalAchieved" value={newHog.highestMedalAchieved} onChange={handleChange} />

      <label htmlFor="hog-image">Image URL</label>
      <input id="hog-image" name="image" value={newHog.image} onChange={handleChange} />

      <button type="submit" className="ui button">Add Hog</button>
    </form>
  );
}

export default HogForm;
