import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Dashboard/Sidebar';
import AssignedToMe from '../components/Tasks/AssignedToMe';
import AssignedByMe from '../components/Tasks/AssignedByMe';
import InProgressTasks from '../components/Tasks/InProgressTasks';
import CompletedTasks from '../components/Tasks/CompletedTasks';
import FinishedTasks from '../components/Tasks/FinishedTasks';
import CreateTask from '../components/Tasks/CreateTask';
import TaskDetail from '../components/Tasks/TaskDetail';
import EditTask from '../components/Tasks/EditTask';
import FilterModal from '../components/Dashboard/FilterModal';
import FilterResults from '../components/Dashboard/FilterResults';
import CalendarModal from '../components/Dashboard/CalendarModal';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [sidebarFilter, setSidebarFilter] = useState({ date: '', type: 'all' });
  const [showFilter, setShowFilter] = useState(false);
  const [showFilterResults, setShowFilterResults] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const allUsers = [
    { id: 1, username: 'Tural', role: 'Rəhbər', name: 'Tural Vəlizadə' },
    { id: 2, username: 'Vüsal', role: 'Müavin', name: 'Seyidli Vüsal' },
    { id: 3, username: 'Fərman', role: 'Əməkdaş', name: 'Fərman Axundov' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    navigate('/');
    return null;
  }

  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem('tasks', JSON.stringify(newTasks));
  };

 const handleCreateTask = (newTask) => {
    const taskWithDates = {
      ...newTask,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    saveTasks([...tasks, taskWithDates]);
  };

 const handleStatusChange = (taskId, newStatus, note = '') => {
    const updated = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          status: newStatus,
          notes: note || task.notes,
          completedAt: newStatus === 'tamamlanmis' ? new Date().toISOString() : task.completedAt,
        };
      }
      return task;
    });
    saveTasks(updated);
  };
  const handleDeleteTask = (taskId) => {
    if (window.confirm('Bu tapşırığı silmək istədiyinizə əminsiniz?')) {
      const updated = tasks.filter((task) => task.id !== taskId);
      saveTasks(updated);
    }
  };
  const handleEditTask = (updatedTask) => {
    const updated = tasks.map((task) => {
      if (task.id === updatedTask.id) {
        return updatedTask;
      }
      return task;
    });
    saveTasks(updated);
  };

  const assignedToMe = tasks.filter(
    (t) => t.assignedTo.includes(user.id) && (t.status === 'yeni' || t.status === 'yeniden_gonderilmis')
  );
  const assignedByMe = tasks.filter((t) => t.assignedBy === user.id && t.status !== 'tamamlanmis');
  const inProgress = tasks.filter(
    (t) => (t.assignedTo.includes(user.id) || t.assignedBy === user.id) && t.status === 'icrada'
  );
  const completed = tasks.filter(
    (t) => (t.assignedTo.includes(user.id) || t.assignedBy === user.id) && t.status === 'icra_edilib'
  );
  const finished = tasks.filter(
    (t) => (t.assignedTo.includes(user.id) || t.assignedBy === user.id) && t.status === 'tamamlanmis'
  );
const filterBySearch = (taskList) => {
    if (!searchQuery) return taskList;
    const query = searchQuery.toLowerCase();
    return taskList.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
  };
  const filterBySidebar = (taskList) => {
    let filtered = taskList;

    if (sidebarFilter.date) {
      filtered = filtered.filter((t) => {
        const createdDate = t.createdAt ? t.createdAt.split('T')[0] : '';
        const deadlineDate = t.deadline ? t.deadline.split('T')[0] : '';
        return createdDate === sidebarFilter.date || deadlineDate === sidebarFilter.date;
      });
    }

    if (sidebarFilter.type === 'assignedToMe') {
      filtered = filtered.filter((t) => t.assignedTo.includes(user.id));
    } else if (sidebarFilter.type === 'assignedByMe') {
      filtered = filtered.filter((t) => t.assignedBy === user.id);
    }

    return filtered;
  };

  const applyFilters = (taskList) => {
    return filterBySidebar(filterBySearch(taskList));
  };
  useEffect(() => {
    const newCount = assignedToMe.length;
    if (newCount > 0) {
      document.title = `(${newCount}) Yeni tapşırıq - TİS`;
    } else {
      document.title = 'TİS';
    }
  }, [assignedToMe]);
 const renderContent = () => {
    switch (activeTab) {
      case 'assignedToMe':
        return <AssignedToMe tasks={applyFilters(assignedToMe)} onStatusChange={handleStatusChange} onTaskClick={setSelectedTask} />;
      case 'assignedByMe':
        return <AssignedByMe tasks={applyFilters(assignedByMe)} allUsers={allUsers} onTaskClick={setSelectedTask} onDeleteTask={handleDeleteTask} onEditTask={setEditingTask} />;
      case 'inProgress':
        return <InProgressTasks tasks={applyFilters(inProgress)} onStatusChange={handleStatusChange} currentUser={user} onTaskClick={setSelectedTask} />;
      case 'completed':
        return <CompletedTasks tasks={applyFilters(completed)} onStatusChange={handleStatusChange} currentUser={user} onTaskClick={setSelectedTask} />;
      case 'finished':
        return <FinishedTasks tasks={applyFilters(finished)} onTaskClick={setSelectedTask} />;
      default:
        return (
          <div className="dashboard-grid">
            <AssignedToMe tasks={applyFilters(assignedToMe)} onStatusChange={handleStatusChange} onTaskClick={setSelectedTask} />
            <AssignedByMe tasks={applyFilters(assignedByMe)} allUsers={allUsers} onTaskClick={setSelectedTask} onDeleteTask={handleDeleteTask} onEditTask={setEditingTask} />
            <InProgressTasks tasks={applyFilters(inProgress)} onStatusChange={handleStatusChange} currentUser={user} onTaskClick={setSelectedTask} />
            <CompletedTasks tasks={applyFilters(completed)} onStatusChange={handleStatusChange} currentUser={user} onTaskClick={setSelectedTask} />
            <FinishedTasks tasks={applyFilters(finished)} onTaskClick={setSelectedTask} />
          </div>
        );
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
  user={user}
  onLogout={handleLogout}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  taskCounts={{
    assignedToMe: assignedToMe.length,
    assignedByMe: assignedByMe.length,
    inProgress: inProgress.length,
    completed: completed.length,
    finished: finished.length,
  }}
  onCalendarOpen={() => setShowCalendar(true)}
      />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>İdarəetmə Paneli</h1>
          <div className="header-actions">
            <input
              type="text"
              className="search-input"
              placeholder="Tapşırıq axtar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className={`btn-filter ${sidebarFilter.date || sidebarFilter.type !== 'all' ? 'filter-active' : ''}`}
              onClick={() => setShowFilter(true)}
            >
              <span className="filter-icon">⚙</span> Filtr
            </button>
            <button onClick={() => setShowCreateTask(true)} className="btn-new-task">+ Yeni Tapşırıq</button>
          </div>
        </div>
        {renderContent()}
        {selectedTask && (
          <TaskDetail
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}
        {editingTask && (
          <EditTask
            task={editingTask}
            users={allUsers}
            onEditTask={handleEditTask}
            onClose={() => setEditingTask(null)}
          />
        )}
       {showFilter && (
          <FilterModal
            currentFilter={sidebarFilter}
            onFilterChange={(filter) => {
              setSidebarFilter(filter);
              setShowFilter(false);
              setShowFilterResults(true);
            }}
            onClose={() => setShowFilter(false)}
          />
        )}

       {showFilterResults && (
          <FilterResults
            tasks={(() => {
              let filtered = tasks.filter((t) =>
                t.assignedTo.includes(user.id) || t.assignedBy === user.id
              );
              

             if (sidebarFilter.date) {
                filtered = filtered.filter((t) => {
                  const createdDate = t.createdAt ? t.createdAt.split('T')[0] : '';
                  const deadlineDate = t.deadline ? t.deadline.split('T')[0] : '';
                  return createdDate === sidebarFilter.date || deadlineDate === sidebarFilter.date;
                });
              }

              if (sidebarFilter.type === 'assignedToMe') {
                filtered = filtered.filter((t) => t.assignedTo.includes(user.id));
              } else if (sidebarFilter.type === 'assignedByMe') {
                filtered = filtered.filter((t) => t.assignedBy === user.id);
              }

              return filtered;
            })()}
            onClose={() => {
              setShowFilterResults(false);
              setSidebarFilter({ date: '', type: 'all' });
            }}
          />
        )}
        {showCalendar && (
          <CalendarModal
            tasks={tasks.filter((t) =>
              t.assignedTo.includes(user.id) || t.assignedBy === user.id
            )}
            onClose={() => setShowCalendar(false)}
          />
        )}
        {showCreateTask && (
          <CreateTask
            users={allUsers}
            currentUser={user}
            onCreateTask={handleCreateTask}
            onClose={() => setShowCreateTask(false)}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;