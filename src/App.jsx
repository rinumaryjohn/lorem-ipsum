import { useState } from "react";
import text from "./data";
import { nanoid } from "nanoid";

const App = () => {
  const [value, setValue] = useState(1);
  const [para, setPara] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPara(text.slice(0, value));
  };
  return (
    <>
      <form className="lorem-form" onSubmit={handleSubmit}>
        <label htmlFor="count"> Number of paragraphs : </label>
        <input
          id="count"
          type="number"
          min="1"
          max="8"
          step="1"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        ></input>
        <button className="btn" type="submit">
          Generate
        </button>
      </form>
      <article className="lorem-text">
        {para.map((text) => {
          return <p key={nanoid()}>{text}</p>;
        })}
      </article>
    </>
  );
};
export default App;
