import React from "react";

function FleetCard({
  fleet,
  onUpdateDriver,
  onToggleAvailability,
  onDelete,
}) {
  const updateDriver = () => {
    const name = prompt("New driver name");
    if (name && name.trim()) {
      onUpdateDriver(fleet.id, name);
    }
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <img src="https://cdn-icons-png.flaticon.com/512/743/743131.png"  width={20}/>
      <p>Reg No: {fleet.regNo}</p>
      <p>Category: {fleet.category}</p>
      <p>Driver: {fleet.driver}</p>
      <p>Status: {fleet.availability}</p>

      <button onClick={updateDriver}>Update Driver</button>
      <button onClick={() => onToggleAvailability(fleet.id)}>
        Toggle Status
      </button>
      <button onClick={() => onDelete(fleet.id)}>Delete</button>
    </div>
  );
}

export default React.memo(FleetCard);
