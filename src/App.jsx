import { useReducer, useState } from "react";
import incidentsData from "./data";
import Home from "./Home";
import Header from "./Header";
import Welcome from "./Welcome";
import { DarkModeProvider } from "./DarkModeContext";  // ✅ import provider

function incidentReducer(state, action) {
  switch (action.type) {
    case "ADD_INCIDENT":
      return [action.payload, ...state];
    case "DELETE_INCIDENT":
      return state.filter((inc) => inc.incident_id !== action.payload);
    default:
      return state;
  }
}

function App() {
  const [view, setView] = useState("incidents");
  const [incidents, dispatch] = useReducer(incidentReducer, incidentsData);

  return (
    <DarkModeProvider>
      <div>
        <Header setView={setView} />
        {view === "incidents" ? (
          <Home incidents={incidents} dispatch={dispatch} />
        ) : (
          <Welcome />
        )}
      </div>
    </DarkModeProvider>
  );
}

export default App;
