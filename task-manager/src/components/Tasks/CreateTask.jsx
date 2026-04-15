import { useState } from 'react';

const CreateTask = ({ users, currentUser, onCreateTask, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);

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

    const newTask = {
      id: Date.now(),
      title,
      description,
      deadline,
      assignedBy: currentUser.id,
      assignedByName: currentUser.name,
      assignedTo: selectedUsers,
      status: 'yeni',
      notes: '',
    };

    onCreateTask(newTask);
    onClose();
  };

  const availableUsers = users.filter((u) => u.id !== currentUser.id);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Yeni Tapşırıq Yarat</h2>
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
            <button type="submit" className="btn-create">Yarat</button>
            <button type="button" onClick={onClose} className="btn-cancel">Ləğv et</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;