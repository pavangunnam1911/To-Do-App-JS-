import React from 'react';
import type { Task, TaskListProps,TaskListState } from "../interfaces/interfaces";

class TaskList extends React.Component<TaskListProps,TaskListState> {
    constructor(props : TaskListProps) {
        super(props);
        this.state = {
            tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
            filteredTasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
        };
    }

    addTask(task : Task) {
        const newTaskId = this.state.tasks.length ? Math.max(...this.state.tasks.map((task) => task.id)) + 1 : 1;
        task.id = newTaskId;

        const updatedTasks = [...this.state.tasks, task];

        this.setState(
            {
                tasks: updatedTasks,
                filteredTasks: updatedTasks,
            },
            () => {
                localStorage.setItem('tasks', JSON.stringify(updatedTasks));
                this.applyFilters();
            }
        );
    };

    deleteTask(taskId : number) {
        const updatedTasks = this.state.tasks.filter((task) => task.id !== taskId);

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
                this.applyFilters();
            }
        );
    };

    editTask(taskId:number, updatedTaskData:Task) {
        const updatedTasks = this.state.tasks.map((task) =>
            task.id === taskId ? { ...task, ...updatedTaskData } : task
        );

        this.setState(
            {
                tasks: updatedTasks,
                filteredTasks: updatedTasks,
            },
            () => {
                localStorage.setItem('tasks', JSON.stringify(updatedTasks));
                this.applyFilters();
            }
        );
    }

    search(searchText: string) {
        let filteredTasks = this.state.tasks;
        if(searchText) {
            const query = searchText.toLowerCase();
            filteredTasks = filteredTasks.filter((task) => task.name && task.name.toLowerCase().includes(query));
        }

        if(this.props.priorityFilter) {
            filteredTasks = filteredTasks.filter((task) => task.priority === this.props.priorityFilter);
        }

        if(this.props.statusFilter) {
            filteredTasks = filteredTasks.filter((task) => task.status === this.props.statusFilter);
        }
    };
    
    componentDidUpdate(prevProps: TaskListProps) {
        if (
            prevProps.searchText !== this.props.searchText ||
            prevProps.priorityFilter !== this.props.priorityFilter ||
            prevProps.statusFilter !== this.props.statusFilter
        ) {
            this.applyFilters();
        }
    }

    applyFilters() {
        const { searchText, priorityFilter, statusFilter } = this.props;
        let filteredTasks = [...this.state.tasks];

        if (searchText) {
            const query = searchText.toLowerCase();
            filteredTasks = filteredTasks.filter(task =>
                task.name.toLowerCase().includes(query)
            );
        }

        if (priorityFilter) {
            filteredTasks = filteredTasks.filter(task =>
                task.priority === priorityFilter
            );
        }

        if (statusFilter) {
            filteredTasks = filteredTasks.filter(task =>
                task.status === statusFilter
            );
        }

        this.setState({ filteredTasks });
    }

    render() {
        return (
            <div>
                {this.state.filteredTasks.length === 0 ? (
                    <p>No Records</p>
                ) : (
                    <ul className="divList">
                        {this.state.filteredTasks.map(task => (
                            <li
                                className="listElement"
                                key={task.id}
                                onClick={() => this.props.onView(task)}
                                style={{
                                    backgroundColor: task.status === 'completed' ? '#d3f9d8' : '', // Light green for completed
                                }}
                            >
                                <div className="taskText">
                                    {task.id}. {task.name}
                                </div>
                                <div className="taskPriority">
                                    {task.priority}
                                </div>
                                <div className="taskStatus">
                                    {task.status}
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
                                            const confirmDelete = window.confirm("Are you sure you want to delete this task?");
                                            if (confirmDelete) {
                                                this.deleteTask(task.id);
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    }

}

export default TaskList;
