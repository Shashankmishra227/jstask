
const fs = require("fs");

class TaskManager{

        
  

    constructor(){
        this.tasks = [];
        
    }

    save(task){
        let tasks;

        tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        
        for(i of tasks){
            if(i.id === task.id){
                i = task;  
            }

             fs.writeFileSync("task.json",JSON.stringify(tasks, null, 2));
        }
        
    }

    addTask(id, task){
        this.tasks.push(task);
        const tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        count =0;
        for(i of tasks.task){
            if(id===i.id){
                tasks.task[count].task.push(task);
                fs.writeFileSync("task.json",JSON.stringify(tasks, null, 2));
                return;
            }
            count++;
        }


        
    }
    viewTasks(id) {
        const tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        return tasks;
    }
    editTask(task_id, num, task){
        const tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        for(i of tasks.task){
            if(task_id===i.id){
                tasks.task[num]=task;
            }
        }
        fs.writeFileSync("task.json",JSON.stringify(tasks, null, 2));

    }
    deleteTask(id){
        const tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        let count =0;
         for(i of tasks.task){
            
            if(task_id===i.id){
                tasks.task = tasks.task.splesh(count, 1);
                return
            }
            count++;
        }
    }

    sortTasks(){
        const tasks = JSON.parse(fs.readFileSync("task.json", "utf8"));
        tasks.task.sort((a, b) => a.priority - b.priority);
        fs.writeFileSync("task.json",JSON.stringify(tasks, null, 2));
        
    }
}
