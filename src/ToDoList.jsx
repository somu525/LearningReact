import React,{useState} from "react";   
function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);

    }
    function addTask(){
        if(newTask.trim() !== ""){
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
    }
    function deleteTask(index){
        setTasks(t => t.filter((_, i) => i !== index));
    }
    function moveUp(index){
        if(index > 0){
            const updatedTasks= [...tasks];
            [updatedTasks[index],updatedTasks[index-1]] = [tasks[index - 1], tasks[index]];
            setTasks(updatedTasks);
        }
    }
    function moveDown(index){
        if(index < tasks.length - 1){
            const updatedTasks= [...tasks];
            [updatedTasks[index],updatedTasks[index+1]] = [tasks[index + 1], tasks[index]];
            setTasks(updatedTasks);
        }
    }

   return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
    <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6 space-y-4">
      <h1 className="text-2xl font-bold text-center text-gray-800">To-Do List</h1>

      <div className="flex space-x-2">
        <input
          type="text"
          value={newTask}
          placeholder="Add a new task"
          onChange={handleInputChange}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      <ol className="space-y-2">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200"
          >
            <span className="flex-1 text-gray-700">{task}</span>
            <div className="space-x-1">
              <button
                onClick={() => deleteTask(index)}
                className="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
              <button
                onClick={() => moveUp(index)}
                className="text-sm bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
              >
                Up
              </button>
              <button
                onClick={() => moveDown(index)}
                className="text-sm bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
              >
                Down
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

}
export default ToDoList;