function TaskItem({ task, onDeleteTask, onToggleTask }) {
  return (
    <div className="task-item">
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span className={task.completed ? 'completed' : ''}>{task.title}</span>
      </div>

      <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>
        Delete
      </button>
    </div>
  )
}

export default TaskItem