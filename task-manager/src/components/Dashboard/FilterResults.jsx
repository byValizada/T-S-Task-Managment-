const FilterResults = ({ tasks, onClose }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleString('az-AZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="filter-results-modal" onClick={(e) => e.stopPropagation()}>
        <div className="filter-results-header">
          <h2>Filtr Nəticələri</h2>
          <span className="filter-results-count">{tasks.length} tapşırıq tapıldı</span>
        </div>

        {tasks.length === 0 ? (
          <p className="empty-text">Uyğun tapşırıq tapılmadı</p>
        ) : (
          <div className="filter-table-wrapper">
            <table className="filter-table">
              <thead>
                <tr>
                  <th>№</th>
                  <th>Tapşırıq adı</th>
                  <th>Verilmə tarixi</th>
                  <th>İcrada</th>
                  <th>İcra olunub</th>
                  <th>Tamamlanıb</th>
                  <th>Tamamlanma tarixi</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task, index) => (
                  <tr key={task.id}>
                    <td>{index + 1}</td>
                    <td>{task.title}</td>
                    <td>{formatDate(task.createdAt)}</td>
                    <td className="status-cell">
                      {task.status === 'icrada' ? (
                        <span className="status-yes">✔</span>
                      ) : (
                        <span className="status-no">—</span>
                      )}
                    </td>
                    <td className="status-cell">
                      {task.status === 'icra_edilib' ? (
                        <span className="status-yes">✔</span>
                      ) : (
                        <span className="status-no">—</span>
                      )}
                    </td>
                    <td className="status-cell">
                      {task.status === 'tamamlanmis' ? (
                        <span className="status-yes">✔</span>
                      ) : (
                        <span className="status-no">—</span>
                      )}
                    </td>
                    <td>{task.status === 'tamamlanmis' && task.completedAt ? formatDate(task.completedAt) : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="modal-buttons">
          <button className="btn-cancel" onClick={onClose}>Bağla</button>
        </div>
      </div>
    </div>
  );
};

export default FilterResults;