import { useState } from 'react';
import DeadlineTag from './DeadlineTag';
const CompletedTasks = ({ tasks, onStatusChange, currentUser, onTaskClick }) => {
  const [rejectNote, setRejectNote] = useState('');
  const [rejectingTaskId, setRejectingTaskId] = useState(null);

  const handleReject = (taskId) => {
    if (!rejectNote) {
      alert('Nöqsanları qeyd edin');
      return;
    }
    onStatusChange(taskId, 'yeniden_gonderilmis', rejectNote);
    setRejectNote('');
    setRejectingTaskId(null);
  };

  return (
    <div className="dashboard-card">
      <h3>İcra olunmuş tapşırıqlar</h3>
      {tasks.length === 0 ? (
        <p className="empty-text">Tapşırıq yoxdur</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className="task-title task-title-clickable" onClick={() => onTaskClick(task)}>{task.title}</span>
              <span className="task-description">{task.description}</span>
              <DeadlineTag deadline={task.deadline} />

              {task.assignedBy === currentUser.id && (
                <div className="task-actions">
                  <button
                    className="btn-approve"
                    onClick={() => onStatusChange(task.id, 'tamamlanmis')}
                  >
                    Təsdiqlə
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => setRejectingTaskId(task.id)}
                  >
                    Geri göndər
                  </button>

                  {rejectingTaskId === task.id && (
                    <div className="reject-section">
                      <textarea
                        value={rejectNote}
                        onChange={(e) => setRejectNote(e.target.value)}
                        placeholder="Nöqsanları qeyd edin"
                        rows="2"
                      />
                      <button className="btn-send-back" onClick={() => handleReject(task.id)}>
                        Göndər
                      </button>
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CompletedTasks;