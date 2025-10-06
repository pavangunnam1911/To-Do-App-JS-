import React from 'react';

class TaskList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            tasks: JSON.parse(localStorage.getItem('tasks')) || [],
            filteredTasks: JSON.parse(localStorage.getItem('tasks')) || [],
        };
    }

    addTask(task) {
        const newTaskId = this.state.tasks.length ? Math.max(...this.state.tasks.map(task => task.id)) + 1 : 1;
        task.id = newTaskId;

        const updatedTasks = [...this.state.tasks, task];

        this.setState(
            {
                tasks: updatedTasks,
                filteredTasks: updatedTasks,
            },
            () => {
                localStorage.setItem('tasks', JSON.stringify(updatedTasks));
            }
        );
    }

    deleteTask(taskId) {
        const updatedTasks = this.state.tasks.filter(task => task.id !== taskId);

        const reIndexedTasks = updatedTasks.map((task, index) => ({
            ...task,
            id: index + 1,
        }));

        this.setState(
            {
                tasks: reIndexedTasks,
                filteredTasks: reIndexedTasks,
            },
            () => {
                localStorage.setItem('tasks', JSON.stringify(reIndexedTasks));
            }
        );
    }

    editTask(taskId, updatedTaskData) {
        const updatedTasks = this.state.tasks.map(task =>
            task.id === taskId ? { ...task, ...updatedTaskData } : task
        );

        this.setState(
            {
                tasks: updatedTasks,
                filteredTasks: updatedTasks,
            },
            () => {
                localStorage.setItem('tasks', JSON.stringify(updatedTasks));
            }
        );
    }

    search(searchText) {
        if (!searchText) {
            this.setState({ filteredTasks: this.state.tasks });
            return;
        }

        const query = searchText.toLowerCase();
        const filteredTasks = this.state.tasks.filter(task =>
            task.name && task.name.toLowerCase().includes(query)
        );

        this.setState({ filteredTasks });
    }

    render() {
        return (
            <div>
                <ul className="divList">
                    {this.state.filteredTasks.map(task => (
                        <li
                            className="listElement"
                            key={task.id}
                            onClick={() => this.props.onView(task)}
                        >
                            <div className="taskText">
                                {task.id}. {task.name}
                            </div>
                            <div className='taskPriority'>
                                {task.priority}
                            </div>
                            <div className="taskButtons">
                                <button
                                    className="editButtons"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        this.props.onEdit(task);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="deleteButtons"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        this.deleteTask(task.id);
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default TaskList;
