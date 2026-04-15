import { useState } from 'react';

const CalendarModal = ({ tasks, onClose }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const months = [
    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun',
    'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
  ];

  const weekDays = ['B.e', 'Ç.a', 'Ç', 'C.a', 'C', 'Ş', 'B'];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const getTasksForDate = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter((t) => {
      const createdDate = t.createdAt ? t.createdAt.split('T')[0] : '';
      const deadlineDate = t.deadline ? t.deadline.split('T')[0] : '';
      return createdDate === dateStr || deadlineDate === dateStr;
    });
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
  };

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

  const statusLabels = {
    yeni: 'Yeni',
    icrada: 'İcrada',
    icra_edilib: 'İcra olunub',
    tamamlanmis: 'Tamamlanıb',
    yeniden_gonderilmis: 'Geri göndərilib',
  };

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

  const selectedTasks = selectedDate ? getTasksForDate(selectedDate) : [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="calendar-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Təqvim</h2>

        <div className="calendar-nav">
          <button className="calendar-nav-btn" onClick={handlePrevMonth}>◀</button>
          <span className="calendar-month-title">{months[currentMonth]} {currentYear}</span>
          <button className="calendar-nav-btn" onClick={handleNextMonth}>▶</button>
        </div>

        <div className="calendar-grid">
          {weekDays.map((day) => (
            <div key={day} className="calendar-weekday">{day}</div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayTasks = getTasksForDate(day);
            const isToday =
              day === today.getDate() &&
              currentMonth === today.getMonth() &&
              currentYear === today.getFullYear();
            const isSelected = selectedDate === day;

            return (
              <div
                key={day}
                className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayTasks.length > 0 ? 'has-tasks' : ''}`}
                onClick={() => setSelectedDate(day)}
              >
                <span className="calendar-day-number">{day}</span>
                {dayTasks.length > 0 && (
                  <span className="calendar-task-dot">{dayTasks.length}</span>
                )}
              </div>
            );
          })}
        </div>

        {selectedDate && (
          <div className="calendar-tasks-list">
            <h4>{selectedDate} {months[currentMonth]} {currentYear} — Tapşırıqlar</h4>
            {selectedTasks.length === 0 ? (
              <p className="empty-text">Bu tarixdə tapşırıq yoxdur</p>
            ) : (
              <ul className="task-list">
                {selectedTasks.map((task) => (
                  <li key={task.id} className="task-item">
                    <span className="task-title">{task.title}</span>
                    <span className="task-description">{task.description}</span>
                    <span className="task-deadline">Verilmə: {formatDate(task.createdAt)}</span>
                    <span className="task-deadline">Son tarix: {formatDate(task.deadline)}</span>
                    <span className={`task-status status-${task.status}`}>
                      {statusLabels[task.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="modal-buttons">
          <button className="btn-cancel" onClick={onClose}>Bağla</button>
        </div>
      </div>
    </div>
  );
};

export default CalendarModal;