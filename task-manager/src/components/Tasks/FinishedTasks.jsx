import DeadlineTag from './DeadlineTag';
const FinishedTasks = ({ tasks, onTaskClick }) => {
  return (
    <div className="dashboard-card">
      <h3>Tamamlanmış tapşırıqlar</h3>
      {tasks.length === 0 ? (
        <p className="empty-text">Tapşırıq yoxdur</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item task-finished">
              <span className="task-title task-title-clickable" onClick={() => onTaskClick(task)}>{task.title}</span>
              <span className="task-description">{task.description}</span>
              <span className="task-from">Tapşırığı verən: {task.assignedByName}</span>
              <DeadlineTag deadline={task.deadline} />
              <span className="task-status status-tamamlanmis">Tamamlanmış</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FinishedTasks;