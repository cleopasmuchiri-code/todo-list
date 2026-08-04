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
        className="border-2 border-black rounded-lg p-2"
        required
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Task Description"
        className="border-2 border-black rounded-lg p-2"
        required
      />
      <select
        className="border-2 border-black rounded-lg p-2"
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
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
        className="border-2 border-black rounded-lg p-2"
        required
      />
      <button
        type="submit"
        className="bg-black font-bold text-xl cursor-pointer hover:scale-98 transition-transform duration-200 ease-in-out text-white py-4 rounded-lg"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
