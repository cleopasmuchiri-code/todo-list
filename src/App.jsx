import Form from "./components/Form";
import List from "./components/List";
import { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState([]);

  const addTask = (task) => {
    setTodo([...todo, task]);
  };

  const deleteTask = (index) => {
    const copy = [...todo];
    copy.splice(index, 1);
    setTodo(copy);
  };

  return (
    <div className="min-h-screen bg-neutral-50 p-6 lg:p-12">
      <header className="flex flex-col items-center justify-center pb-10">
        <h1 className="text-3xl font-extrabold tracking-tight">TODO LIST</h1>
        <div className="w-14 h-1.5 rounded-full bg-black mt-2"></div>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto items-start">
        <div className="w-full lg:w-85 lg:shrink-0 bg-white rounded-xl border border-neutral-200 shadow-sm p-6 lg:sticky lg:top-12">
          <Form addTask={addTask} />
        </div>

        <div className="w-full flex-1">
          <List todo={todo} deleteTask={deleteTask} />
        </div>
      </div>
    </div>
  );
};

export default App;
