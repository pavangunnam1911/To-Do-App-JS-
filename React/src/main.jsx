import { createRoot } from "react-dom/client";
import { useState, useEffect } from 'react';
import './App.css';

const root = createRoot(document.getElementById("root"));

function App() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  function closeForm(e) {
    e.preventDefault(); 
    setIsFormVisible(false);
  }

  function showForm(e) {
    e.preventDefault();
    setIsFormVisible(true);
  }

  function deleteTask() {

  }

  function editTask() {

  }

  return (
    <>
      <div className="viewAll">
        <h1 className="mainHeading">TO DO LIST</h1>
        <div id="AddTaskContainer" className="addTaskContainer">
          <input id="AddInput" className="addInput" />
          <button id='AddInputBtn' className="addInputBtn" onClick={showForm}>ADD +</button>
        </div>
        <div>
          <ul className="divList">
            <li className="listElement">
              Task Name 
              <button className="editButtons" onClick={editTask}>Edit</button>
              <button className="deleteButtons" onClick={deleteTask}>Delete</button>
            </li>
          </ul>
        </div>
      </div>

      {isFormVisible && (
        <div id="FormPopup" className="formPopup">
          <form>
            <h2>Add New Task </h2>
            <div className="formInputs">
              <label className="formLabel">Task ID<br /></label>
              <input type="text" />
            </div>
            <div className="formInputs">
              <label className="formLabel">Task Name<br /></label>
              <input type="text" />
            </div>
            <div className="formInputs">
              <label className="formLabel">Task Description<br /></label>
              <input type="text" />
            </div>
            <div className="formInputs">
              <label className="formLabel">Task Priority<br /></label>
              <select>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div>
              <button className="addTask">Add Task</button>
              <button
                id="cancel"
                className="cancelAdding"
                onClick={closeForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

root.render(<App />);
