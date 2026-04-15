import { useState } from 'react';

const FilterModal = ({ onFilterChange, onClose, currentFilter }) => {
  const [filterDate, setFilterDate] = useState(currentFilter.date || '');
  const [filterType, setFilterType] = useState(currentFilter.type || 'all');

  const handleApply = () => {
    onFilterChange({ date: filterDate, type: filterType });
    onClose();
  };

  const handleClear = () => {
    setFilterDate('');
    setFilterType('all');
    onFilterChange({ date: '', type: 'all' });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Filtr</h2>
        <div className="filter-group">
          <label>Tarix:</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="filter-date-modal"
          />
        </div>
        <div className="filter-group">
          <label>Növ:</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select-modal"
          >
            <option value="all">Hamısı</option>
            <option value="assignedToMe">Mənə qoyulmuş</option>
            <option value="assignedByMe">Mənim qoyduğum</option>
          </select>
        </div>
        <div className="modal-buttons">
          <button className="btn-create" onClick={handleApply}>Tətbiq et</button>
          <button className="btn-clear-filter-modal" onClick={handleClear}>Təmizlə</button>
          <button className="btn-cancel" onClick={onClose}>Bağla</button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;