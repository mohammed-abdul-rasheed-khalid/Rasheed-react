import IncidentList from "./IncidentList";
import { useContext } from "react";
import { DarkModeContext } from "./DarkModeContext";

function Home({ incidents, dispatch }) {
  const { toggleDarkMode } = useContext(DarkModeContext);

  const deleteIncident = (incident_id) => {
    dispatch({ type: 'DELETE_INCIDENT', payload: incident_id });
  };

  const addIncident = (newIncident) => {
    dispatch({ type: 'ADD_INCIDENT', payload: newIncident });
  };

  return (
    <div>
      <h2 style={{ color: 'white' }}>Incidents....................</h2>
      {/* <button onClick={toggleDarkMode}>Toggle Dark Mode</button> */}
      <IncidentList data={incidents} onDelete={deleteIncident} onAdd={addIncident} />
    </div>
  );
}

export default Home;
