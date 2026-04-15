import { useState } from 'react';

const EditTask = ({ task, users, onEditTask, onClose }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [deadline, setDeadline] = useState(task.deadline);
  const [selectedUsers, setSelectedUsers] = useState(task.assignedTo);

  const handleUserSelect = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter((id) => id !== userId));
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title) {
      alert('Tapşırıq adı daxil edin');
      return;
    }
    if (!deadline) {
      alert('Bitirmə vaxtı təyin edin');
      return;
    }
    if (selectedUsers.length === 0) {
      alert('Ən azı bir şəxs seçin');
      return;
    }

    const updatedTask = {
      ...task,
      title,
      description,
      deadline,
      assignedTo: selectedUsers,
    };

    onEditTask(updatedTask);
    onClose();
  };

  const availableUsers = users.filter((u) => u.id !== task.assignedBy);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Tapşırığı Redaktə Et</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Tapşırıq adı:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tapşırıq adı daxil edin"
            />
          </div>
          <div>
            <label>Təsvir:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tapşırıq haqqında ətraflı məlumat"
              rows="3"
            />
          </div>
          <div>
            <label>Bitirmə vaxtı:</label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>
          <div>
            <label>Təyin ediləcək şəxslər:</label>
            <div className="user-select-list">
              {availableUsers.map((u) => (
                <label key={u.id} className="user-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(u.id)}
                    onChange={() => handleUserSelect(u.id)}
                  />
                  {u.name} ({u.role})
                </label>
              ))}
            </div>
          </div>
          <div className="modal-buttons">
            <button type="submit" className="btn-create">Yadda saxla</button>
            <button type="button" onClick={onClose} className="btn-cancel">Ləğv et</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTask;