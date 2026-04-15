import DeadlineTag from './DeadlineTag';

const InProgressTasks = ({ tasks, onStatusChange, currentUser, onTaskClick }) => {
  return (
    <div className="dashboard-card">
      <h3>İcra olunmaqda olan tapşırıqlar</h3>
      {tasks.length === 0 ? (
        <p className="empty-text">Tapşırıq yoxdur</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className="task-title task-title-clickable" onClick={() => onTaskClick && onTaskClick(task)}>{task.title}</span>
              <span className="task-description">{task.description}</span>
              <DeadlineTag deadline={task.deadline} />
              {currentUser && task.assignedTo.includes(currentUser.id) && onStatusChange && (
                <div className="task-actions">
                  <button
                    className="btn-done"
                    onClick={() => onStatusChange(task.id, 'icra_edilib')}
                  >
                    İcra edildi
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InProgressTasks;