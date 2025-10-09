export interface Task {
    id : number;
    name : string;
    description: string;
    priority: 'High' | 'Medium' | 'Low' ;
    status: 'completed' | 'pending';
}

export interface AppState{
    isFormVisible: boolean;
    taskToEdit: Task | null;
    searchText: string;
    readOnly: boolean;
    priorityFilter: 'High' | 'Medium' | 'Low' | '';
    statusFilter: 'completed' | 'pending' | '';
}

export interface TaskListProps{
    onEdit: (task: Task) => void;
    onView: (task: Task) => void;
    priorityFilter: 'High' | 'Medium' | 'Low' | '';
    statusFilter: 'completed' | 'pending' | '';
    searchText: string;
}

export interface TaskListState{
    tasks: Task[];
    filteredTasks: Task[];
}

export interface TaskFormProps {
    taskToEdit?: Task | null;
    readOnly : boolean;
    onClose : () => void;
    onAdd:(task: Task) => void;
    onEdit: (id: number, task: Task) => void;
}

export interface TaskFormState {
    id: number | '' ;
    name : string;
    description : string;
    priority : 'High' | 'Medium' | 'Low' ;
    status: 'completed' | 'pending';
}