import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState(false);

  const refresh = () => {
    setReload(!reload);
  };

  return (
    <div className="container">
      <h1>Student CRUD App</h1>

      <StudentForm selected={selected} refresh={refresh} />
      <StudentList key={reload} setSelected={setSelected} />
    </div>
  );
}

export default App;