const DeadlineTag = ({ deadline }) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diff = deadlineDate - now;
  const hoursLeft = diff / (1000 * 60 * 60);

  let className = "deadline-tag";
  let label = "";

  if (diff < 0) {
    className += " deadline-overdue";
    label = "Vaxtı keçib!";
  } else if (hoursLeft < 24) {
    className += " deadline-urgent";
    label = "24 saatdan az qalıb";
  } else if (hoursLeft < 72) {
    className += " deadline-warning";
    label = "3 gündən az qalıb";
  }

  const formatted = deadlineDate.toLocaleString("az-AZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={className}>
      <span>Son tarix: {formatted}</span>
      {label && <span className="deadline-label">{label}</span>}
    </div>
  );
};

export default DeadlineTag;
