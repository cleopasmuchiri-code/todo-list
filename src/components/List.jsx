const List = ({ todo, deleteTask }) => {
  if (todo.length === 0) {
    return (
      <main className="bg-amber-50 p-8 rounded-lg">
        <p className="text-center text-neutral-400 text-sm">No tasks yet</p>
      </main>
    );
  }
  return (
    <main className="bg-amber-50 p-6 rounded-lg flex flex-col gap-4">
      {todo.map((task, index) => {
        // to check if task is reached
        const isOverdue = task.deadline && new Date(task.deadline) < new Date();

        return (
          <div
            key={index}
            className="bg-white rounded-lg border border-neutral-200 p-4 flex justify-between items-start gap-4 shadow-sm"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-neutral-900">
                  {task.taskName}
                </h3>
                {task.category && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full ${  
                      bg-neutral-100 text-neutral-600"
                  >
                    {task.category}
                  </span>
                )}
              </div>

              {task.description && (
                <p className="text-sm text-neutral-500">{task.description}</p>
              )}

              {task.deadline && (
                <p
                  className={`text-xs ${
                    isOverdue ? "text-red-500" : "text-neutral-400"
                  }`}
                >
                  Due {task.deadline}
                  {isOverdue ? " (overdue)" : ""}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => deleteTask(index)}
              className="cursor-pointer text-sm text-neutral-400 hover:text-red-500 transition-colors shrink-0"
            >
              Delete
            </button>
          </div>
        );
      })}
    </main>
  );
};

export default List;
