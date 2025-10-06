import React from 'react';

class TaskForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            id: '',
            name: '',
            description: '',
            priority: 'High',
        };
    }

    handleChange = (e) => {
        const { name, value } = e.target;
        if (!this.props.readOnly) {
            this.setState({ [name]: value });
        }
    };

    handleSubmit = (e) => {
        e.preventDefault();
        if (this.state.name) {
            if (this.props.taskToEdit) {
                this.props.onEdit(this.state.id, this.state);
            } else {
                this.props.onAdd(this.state);
            }
            this.props.onClose();
        }
    };

    componentDidMount() {
        if (this.props.taskToEdit) {
            const { id, name, description, priority } = this.props.taskToEdit;
            this.setState({ id, name, description, priority });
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
