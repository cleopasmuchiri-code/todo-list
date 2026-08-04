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
    <div className="p-12 flex flex-col lg:flex-row">
      <div>TODO LIST</div>
      <div className="flex flex-col lg:flex-row gap-8">
        <Form addTask={addTask} />
        <List todo={todo} deleteTask={deleteTask} />
      </div>
    </div>
  );
};

export default App;
