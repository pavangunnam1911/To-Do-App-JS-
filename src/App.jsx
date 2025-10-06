import React from 'react';
import TaskForm from './Components/TaskForm';
import TaskList from './Components/TaskList';

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isFormVisible: false,
            taskToEdit: null,
            searchText: '',
            readOnly: false,
        };
    }

    closeForm = () => {
        this.setState({ isFormVisible: false, taskToEdit: null, readOnly: false });
    };

    showForm = () => {
        this.setState({ isFormVisible: true, taskToEdit: null, readOnly: false });
    };

    editTask = (task) => {
        this.setState({ isFormVisible: true, taskToEdit: task, readOnly: false });
    };

    viewTask = (task) => {
        this.setState({ isFormVisible: true, taskToEdit: task, readOnly: true });
    };

    addTask = (task) => {
        this.taskList.addTask(task);
    };

    handleSearch = (e) => {
        const searchText = e.target.value;
        this.setState({ searchText });
        this.taskList.search(searchText);
    };

    render() {
        return (
            <div className="viewAll">
                <h1 className="mainHeading">TO DO LIST</h1>
                <div id="AddTaskContainer" className="addTaskContainer">
                    <input
                        id="AddInput"
                        className="addInput"
                        placeholder="Search Task"
                        value={this.state.searchText}
                        onChange={this.handleSearch}
                        autoComplete="off"
                    />
                    <button
                        id="AddInputBtn"
                        className="addInputBtn"
                        onClick={this.showForm}
                    >
                        ADD +
                    </button>
                </div>

                <TaskList
                    ref={(ref) => { this.taskList = ref; }}
                    onEdit={this.editTask}
                    onView={this.viewTask}
                />

                {this.state.isFormVisible && (
                    <TaskForm
                        taskToEdit={this.state.taskToEdit}
                        readOnly={this.state.readOnly}
                        onClose={this.closeForm}
                        onAdd={this.addTask}
                        onEdit={(id, task) => this.taskList.editTask(id, task)}
                    />
                )}
            </div>
            );
          }
}

export default App;

