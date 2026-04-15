import DeadlineTag from './DeadlineTag';
const AssignedToMe = ({ tasks, onStatusChange, onTaskClick }) => {
  return (
    <div className="dashboard-card">
      <h3>Mənə qoyulmuş tapşırıqlar</h3>
      {tasks.length === 0 ? (
        <p className="empty-text">Tapşırıq yoxdur</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className="task-title task-title-clickable" onClick={() => onTaskClick(task)}>{task.title}</span>
              <span className="task-description">{task.description}</span>
              <span className="task-from">Tapşırığı verən: {task.assignedByName}</span>
              <DeadlineTag deadline={task.deadline} />
              {task.status === 'yeniden_gonderilmis' && (
                <div className="reject-note">
                  <strong>Nöqsanlar:</strong> {task.notes}
                </div>
              )}
              <div className="task-actions">
                <button
                  className="btn-start"
                  onClick={() => onStatusChange(task.id, 'icrada')}
                >
                  İcraya başla
                </button>
                <button
                  className="btn-done"
                  onClick={() => onStatusChange(task.id, 'icra_edilib')}
                >
                  İcra edildi
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AssignedToMe;