import React from 'react';
import type  { ChangeEvent, FormEvent } from 'react';
import type { Task, TaskFormProps,TaskFormState } from "../interfaces/interfaces";

class TaskForm extends React.Component<TaskFormProps , TaskFormState> {
    constructor(props : TaskFormProps) {
        super(props);
        this.state = {
            id: '',
            name: '',
            description: '',
            priority: 'Low',
            status: 'pending',
        };
    }

    handleChange = (event : ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        if (!this.props.readOnly) {
            this.setState((prevState) => ({
                ...prevState,
                [name as keyof TaskFormState]:
                value,
            }));
        }
    };

    handleSubmit = (event : FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (this.state.name) {
            const taskData: Task = {
                id: this.state.id === ''? 0 : this.state.id as number,
                name: this.state.name,
                description: this.state.description,
                priority: this.state.priority,
                status: this.state.status,
            };
            if (this.props.taskToEdit) {
                this.props.onEdit(this.state.id as number, taskData);
            } else {
                this.props.onAdd(this.state as Task);
            }
            this.props.onClose();
        }
    };

    componentDidMount() {
        if (this.props.taskToEdit) {
            const { id, name, description, priority ,status} = this.props.taskToEdit;
            this.setState({ id, name, description, priority ,status});
        }
    }

    render() {
        const { readOnly } = this.props;
        const isEdit = !!this.props.taskToEdit;

        return (
            <div id="FormPopup" className="formPopup">
                <form onSubmit={this.handleSubmit}>
                    <h2>{readOnly ? 'Task Details' : isEdit ? 'Edit Task' : 'Add New Task'}</h2>
                    {readOnly &&(<div className="formInputs" id='id'>
                        <label className="formLabel">Task ID<br /></label>
                        <input
                            type="text"
                            name="id"
                            value={this.state.id}
                            disabled
                        />
                    </div>)
                    }
                    <div className="formInputs">
                        <label className="formLabel">Task Name<br /></label>
                        <input
                            type="text"
                            name="name"
                            value={this.state.name}
                            onChange={this.handleChange}
                            disabled={readOnly}
                            required
                        />
                    </div>
                    <div className="formInputs">
                        <label className="formLabel">Task Description<br /></label>
                        <input
                            type="text"
                            name="description"
                            value={this.state.description}
                            onChange={this.handleChange}
                            disabled={readOnly}
                            required
                        />
                    </div>
                    <div className="formInputs" id='options'>
                        <label className="formLabel">Task Priority<br /></label>
                        <select
                            name="priority"
                            value={this.state.priority}
                            onChange={this.handleChange}
                            disabled={readOnly}
                        >
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>
                    </div>
                    {(readOnly || isEdit) && (
                        <div className="formInputs" id='options'>
                            <label className="formLabel">Task Status<br /></label>
                            <select
                                name="status"
                                value={this.state.status}
                                onChange={this.handleChange}
                                disabled={readOnly}
                            >
                                <option value="completed">Completed</option>
                                <option value="pending">pending</option>
                            </select>
                        </div>
                    )}
                    <div className="formButtons">
                        {!readOnly && (
                            <button className="addTask" type="submit">
                                {isEdit ? 'Update Task' : 'Add Task'}
                            </button>
                        )}
                        <button
                            id="cancel"
                            className="cancelAdding"
                            onClick={this.props.onClose}
                            type="button"
                        >
                            Cancel
                        </button>
                    </div>
                    
                </form>
            </div>
        );
    }
}

export default TaskForm;
