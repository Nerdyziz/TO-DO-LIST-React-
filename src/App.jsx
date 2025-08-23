import { useState, useEffect } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

function App() {
  const [todo, populate] = useState("");
  const [todos, saveTodos] = useState([]);
  const [complete , setComplete] = useState(false)
  function save(newTodo) {
    localStorage.setItem("todos", JSON.stringify(newTodo));
  }

  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      saveTodos(JSON.parse(stored));
    }
  }, []);

  const handleChange = (e) => {
    populate(e.target.value);
  };

  const handleSave = () => {
    if (todo) {
      const newTodo = [...todos, { id: uuidv4(), todo, isCompleted: false }];
      saveTodos(newTodo);
      populate("");
      save(newTodo);
    }
  };
  const handleCheckbox = (e) => {
    const id = e.target.value;
    const updatedTodos = todos.map((t) =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    );

    saveTodos(updatedTodos);
    save(updatedTodos);
  };
  const handleEdit = (id) => {
    const task = todos.find((todo) => {
      return todo.id === id;
    });
    populate(task.todo);
    const updatedTodos = todos.filter((t) => t.id !== id);
    saveTodos(updatedTodos);
    save(updatedTodos);
  };
  const handleDelete = (id) => {
    if (confirm("Do You Want To Delete This Task?")) {
      const updatedTodos = todos.filter((t) => t.id !== id);
      saveTodos(updatedTodos);
      save(updatedTodos);
    }
  };

  return (
    <>
      <div className="con flex flex-col w-80 md:w-[40vw] h-96 md:h-[80vh] rounded-3xl bg-gray-700 items-center relative p-3 m-auto">
        <div className="title flex h-[20%] w-full text-white items-center justify-center font-bold lg:text-5xl md:text-3xl text-2xl">
          <h1>TO-DO-LIST</h1>
        </div>
        <hr className="border-t-2 border-slate-500 w-full" />
        <div className="int flex flex-col h-[20%] w-full justify-center items-center gap-3 my-2">
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="w-[80%]  px-3 md:py-2  py-1 rounded-full"
            placeholder="Enter Task..."
          />
          <button
            onClick={handleSave}
            className=" w-[20%] md:px-3 py-1 bg-slate-300 text-black rounded-full hover:scale-105 hover:transition-all hover:duration-500"
          >
            Save
          </button>
        </div>
        <hr className="border-t-2 border-slate-500 w-full" />
        <div className="show flex h-[10%] w-full justify-center items-center gap-2">
          <input type="checkbox" name="completed" onChange={() => setComplete(!complete)} checked={complete} />
          <label htmlFor="completed" className="text-white">
            Completed Tasks
          </label>
        </div>
        <div className="tasks flex flex-col h-[43%] w-full justify-start items-center py-3 gap-2 overflow-y-auto">
          {todos.map((item) => {
            return (
              (complete || !item.isCompleted) && <div
                className={`task w-[90%] m-h-[20%] ${
                  item.isCompleted ? "bg-green-300" : "bg-slate-300"
                } rounded-xl flex justify-between items-center px-3 py-3`}
                key={item.id}
              >
                <div className="gap-2 flex items-center m-h-[20%] pr-2">
                  <input
                    type="checkbox"
                    value={item.id}
                    checked={item.isCompleted}
                    onChange={handleCheckbox}
                  />
                  <label
                    htmlFor="check"
                    className={`${item.isCompleted ? "line-through" : ""} text-md`}
                  >
                    {item.todo}
                  </label>
                </div>
                <div className="gap-2 flex items-center">
                  <span
                    className="cursor-pointer text-[20px]"
                    onClick={() => handleEdit(item.id)}
                  >
                    <FaRegEdit />
                  </span>
                  <span
                    className="cursor-pointer text-[20px]"
                    onClick={() => handleDelete(item.id)}
                  >
                    <MdDeleteOutline />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
