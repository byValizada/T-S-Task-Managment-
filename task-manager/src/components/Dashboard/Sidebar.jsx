import { useState } from "react";

const Sidebar = ({ user, onLogout, activeTab, onTabChange, taskCounts,onCalendarOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "all", label: "Bütün tapşırıqlar", count: null },
    {
      id: "assignedToMe",
      label: "Mənə qoyulmuş",
      count: taskCounts.assignedToMe,
    },
    {
      id: "assignedByMe",
      label: "Mənim qoyduğum",
      count: taskCounts.assignedByMe,
    },
    { id: "inProgress", label: "İcra olunmaqda", count: taskCounts.inProgress },
    { id: "completed", label: "İcra olunmuş", count: taskCounts.completed },
    { id: "finished", label: "Tamamlanmış", count: taskCounts.finished },
  ];

  const handleTabChange = (id) => {
    onTabChange(id);
    setIsOpen(false);
  };

  return (
    <>
      <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
        <span className={`hamburger-icon ${isOpen ? "open" : ""}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
      )}

      <div className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <h2>TİS</h2>
        </div>
        <div className="sidebar-user">
          <div className="sidebar-avatar">{user.name.charAt(0)}</div>
          <div>
            <p className="sidebar-name">{user.name}</p>
            <p className="sidebar-role">{user.role}</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-link ${activeTab === item.id ? "active" : ""}`}
              onClick={() => handleTabChange(item.id)}
            >
              {item.label}
              {item.count !== null && item.count > 0 && (
                <span className="sidebar-badge">{item.count}</span>
              )}
            </button>
          ))}
        </nav>
        <button className="sidebar-calendar-btn" onClick={() => onCalendarOpen()}>
        📅 Təqvim
      </button>
        <button onClick={onLogout} className="sidebar-logout">
          Çıxış
        </button>
      </div>
    </>
  );
};

export default Sidebar;
