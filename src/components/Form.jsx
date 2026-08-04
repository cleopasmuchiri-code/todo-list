import { useState } from "react";

const Form = ({ addTask }) => {
  const [formData, setFormData] = useState({
    taskName: "",
    description: "",
    category: "",
    deadline: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    addTask(formData);

    setFormData({ taskName: "", description: "", category: "", deadline: "" });
  }

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
      <input
        name="taskName"
        value={formData.taskName}
        onChange={handleChange}
        placeholder="Task name"
        className="border-2 border-black p-2"
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Task Description"
        className="border-2 border-black p-2"
      />
      <select
        className="border-2 border-black p-2"
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="">Select category</option>
        <option value="work">Work</option>
        <option value="personal">Personal</option>
      </select>
      <input
        type="date"
        name="deadline"
        value={formData.deadline}
        onChange={handleChange}
        className="border-2 border-black p-2"
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;
