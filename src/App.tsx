import React from 'react';
import type { ChangeEvent } from 'react';
import TaskForm from './Components/TaskForm';
import TaskList from './Components/TaskList';
import "./App.css";
import type { Task, AppState } from "./interfaces/interfaces";


class App extends React.Component<{}, AppState> {
    private taskList: React.RefObject<TaskList | null>;

    constructor(props :{}) {
        super(props);
        this.state = {
            isFormVisible: false,
            taskToEdit: null,
            searchText: '',
            readOnly: false,
            priorityFilter: '',
            statusFilter: '',
        };
        this.taskList = React.createRef();
    }

    closeForm = () => {
        this.setState({ isFormVisible: false, taskToEdit: null, readOnly: false });
    };

    showForm = () => {
        this.setState({ isFormVisible: true, taskToEdit: null, readOnly: false });
    };

    editTask = (task :Task) => {
        this.setState({ isFormVisible: true, taskToEdit: task, readOnly: false });
    };

    viewTask = (task:Task) => {
        this.setState({ isFormVisible: true, taskToEdit: task, readOnly: true });
    };

    addTask = (task:Task) => {
        if (this.taskList.current) {
            this.taskList.current.addTask(task);
        }
        
    };

    handleSearch = (event : ChangeEvent<HTMLInputElement>) => {
        const searchText = event.target.value;
        this.setState({ searchText });
        if(this.taskList.current) {
            this.taskList.current.search(searchText);
        }
    };

    render() {
        return (
          <>
            <div><h1 className="mainHeading">TO DO LIST</h1></div>
            <div className="viewAll">
      
                <div id="AddTaskContainer" className="addTaskContainer">
                    <input
                        id="AddInput"
                        className="addInput"
                        placeholder="Search Task"
                        value={this.state.searchText}
                        onChange={this.handleSearch}
                        autoComplete="off"
                    />
                    <select
                        value={this.state.priorityFilter}
                        onChange={(e) => this.setState({ priorityFilter: e.target.value })}
                        className="filterSelect"
                    >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>

                    <select
                        value={this.state.statusFilter}
                        onChange={(e) => this.setState({ statusFilter: e.target.value })}
                        className="filterSelect"
                    >
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                    </select>

                    <button
                        id="AddInputBtn"
                        className="addInputBtn"
                        onClick={this.showForm}
                    >
                        ADD +
                    </button>
                </div>

                <TaskList
                    ref={this.taskList}
                    onEdit={this.editTask}
                    onView={this.viewTask}
                    priorityFilter={this.state.priorityFilter}
                    statusFilter={this.state.statusFilter}
                    searchText={this.state.searchText}
                />

                {this.state.isFormVisible && (
                    <TaskForm
                        taskToEdit={this.state.taskToEdit}
                        readOnly={this.state.readOnly}
                        onClose={this.closeForm}
                        onAdd={this.addTask}
                        onEdit={(id, task) => this.taskList.current?.editTask(id, task)}
                    />
                )}
            </div>
            </>
            );
          }
}

export default App;

