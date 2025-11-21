import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, deleteTask } from "../services/taskService";
import TaskItem from "../components/TaskItem";
import "../styles/Home.css";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const tasksData = await getTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error("Error al cargar las tareas:", error);
      alert("Error al cargar las tareas");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const confirmar = window.confirm(
      "Estas seguro de que quieres eliminar esta tarea ?"
    );

    if (confirmar) {
      try {
        await deleteTask(id);
        loadTasks();
      } catch (error) {
        console.error("Error al eliminar la tarea:", error);
        alert("Error al eliminar la tarea");
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/form/${id}`);
  };

  const handleCreate = () => {
    navigate("/form");
  };

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading">
          <div className="spinner-large"></div>
          <h2>Cargando tareas...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Lista de Tareas</h1>
        <button onClick={handleCreate} className="btn-create">
          ➕ Nueva Tarea
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon"></div>
          <h2>No hay tareas aún</h2>
          <p>¡Crea tu primera tarea para comenzar!</p>
          <button onClick={handleCreate} className="btn-create-empty">
            Crear Primera Tarea
          </button>
        </div>
      ) : (
        <div className="tasks-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
