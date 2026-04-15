import DeadlineTag from './DeadlineTag';

const statusLabels = {
  yeni: 'Yeni',
  icrada: 'İcra olunur',
  icra_edilib: 'İcra edilib, baxılmayıb',
  tamamlanmis: 'Tamamlanmış',
  yeniden_gonderilmis: 'Geri göndərilmiş',
};

const AssignedByMe = ({ tasks, allUsers, onTaskClick, onDeleteTask, onEditTask }) => {
  const getUserName = (userId) => {
    const user = allUsers.find((u) => u.id === userId);
    return user ? user.name : 'Naməlum';
  };

  return (
    <div className="dashboard-card">
      <h3>Mənim qoyduğum tapşırıqlar</h3>
      {tasks.length === 0 ? (
        <p className="empty-text">Tapşırıq yoxdur</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-item-header">
                <span className="task-title task-title-clickable" onClick={() => onTaskClick(task)}>{task.title}</span>
                {task.status !== 'tamamlanmis' && (
                  <>
                    <button className="btn-edit" onClick={() => onEditTask(task)}>Redaktə</button>
                    <button className="btn-delete" onClick={() => onDeleteTask(task.id)}>Sil</button>
                  </>
                )}
              </div>
              <span className="task-description">{task.description}</span>
              <span className="task-assignee">
                Təyin edilən: {task.assignedTo.map((id) => getUserName(id)).join(', ')}
              </span>
              <DeadlineTag deadline={task.deadline} />
              <span className={`task-status status-${task.status}`}>
                {statusLabels[task.status]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AssignedByMe;