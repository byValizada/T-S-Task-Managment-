const statusLabels = {
  yeni: 'Yeni',
  icrada: 'İcra olunur',
  icra_edilib: 'İcra edilib, baxılmayıb',
  tamamlanmis: 'Tamamlanmış',
  yeniden_gonderilmis: 'Geri göndərilmiş',
};

const TaskDetail = ({ task, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Tapşırıq Detalları</h2>
        <div className="task-detail">
          <div className="detail-row">
            <span className="detail-label">Ad:</span>
            <span className="detail-value">{task.title}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Təsvir:</span>
            <span className="detail-value">{task.description || 'Təsvir yoxdur'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className={`task-status status-${task.status}`}>
              {statusLabels[task.status]}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Son tarix:</span>
            <span className="detail-value">{task.deadline}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Tapşırığı verən:</span>
            <span className="detail-value">{task.assignedByName}</span>
          </div>
          {task.notes && (
            <div className="detail-row">
              <span className="detail-label">Nöqsanlar:</span>
              <div className="reject-note">{task.notes}</div>
            </div>
          )}
        </div>
        <div className="modal-buttons">
          <button onClick={onClose} className="btn-cancel">Bağla</button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;