//  Task Structure: Each task has the following attributes: 
// • ID (unique identifier) 
// • Title (string) 
// • Description (string) 
// • Priority (low, medium, high) 
// • Due date (optional, in 
// YYYY-MM-DD format) 
// • Completion status (boolean, whether the task is done or not) 
// • Creation date (timestamp when the task is created)   
//  Features: 
// • Add Task: The user can add a task with a title, description, priority, and due date. 
// • View Tasks: The user can view all tasks, or filter by completed, incomplete, or sort by priority or due date. 
// • Edit Task: The user can update a task's details, including title, description, priority, or due date. 
// • Delete Task: The user can delete a task by its ID. 
// • Mark as Completed: The user can mark a task as completed or uncompleted. 
// • Save to File: The system will save all tasks to a file (e.g., JSON, CSV, or plain text). 
// • Load from File: When the system starts, it should load tasks from the file (if available). 
// • Sort Tasks: The user can sort tasks by creation date, priority, or completion status.
class Task{
    constructor(id, title, description, priority, due_date, complition_status, current_Date){
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.due_date = due_date;
        this.complition_status = complition_status;
        this.current_Date = current_Date;
        this.tasks = [];
    }
    markComplited(){
        this.complition_status = !this.complition_status;
    }
    updateDetail(obj){
        Object.assign(this, obj);
    }
}