import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, fetchTasks, updateTask, deleteTask } from "../redux/firestoreSlice";

export default function FirestoreTasks() {
  const dispatch = useDispatch();
  const { tasks } = useSelector((state) => state.tasks);

  const [taskName, setTaskName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: "" });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleAdd = () => {
    if (!taskName.trim()) return;
    dispatch(addTask({ name: taskName }));
    setTaskName("");
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setEditData({ name: task.name });
  };

  const handleUpdate = () => {
    dispatch(updateTask({ id: editId, data: editData }));
    setEditId(null);
    setEditData({ name: "" });
  };

  return (
    <div className="container mt-4">
      <h2>Firestore Tasks</h2>

      {/* Add Task */}
      <div className="mb-3 d-flex gap-2">
        <input
          className="form-control"
          placeholder="Task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Tasks List */}
      <ul className="list-group">
        {tasks.map((task) => (
          <li key={task.id} className="list-group-item d-flex justify-content-between">
            {editId === task.id ? (
              <>
                <input
                  className="form-control me-2"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />
                <button className="btn btn-success me-2" onClick={handleUpdate}>
                  Save
                </button>
                <button className="btn btn-secondary" onClick={() => setEditId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{task.name}</span>
                <div>
                  <button
                    className="btn btn-warning me-2"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => dispatch(deleteTask(task.id))}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
