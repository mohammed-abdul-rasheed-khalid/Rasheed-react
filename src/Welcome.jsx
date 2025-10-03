import { useState, useEffect, useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";
import styles from "./Welcome.module.css";
import axios from "axios";

function Welcome() {
  const [joke, setJoke] = useState("");
  const { darkMode } = useContext(DarkModeContext);

  useEffect(() => {
    axios.get("https://official-joke-api.appspot.com/random_joke")
      // .then((res) => res.json())
      .then((result) => {
        setJoke(`${result.data.setup} - ${result.data.punchline}`);
      });
  }, []);

  return (
    <div className={`${styles.welcome} ${darkMode ? styles.dark : styles.light}`}>
      Welcome
      {joke && <p className={styles.joke}>{joke}</p>}
    </div>
  );
}

export default Welcome;
