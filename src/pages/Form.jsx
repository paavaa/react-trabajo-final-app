import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTask, getTaskById, updateTask } from "../services/taskService";
import "../styles/Form.css";

function Form() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  //efecto para la tarea
  useEffect(() => {
    if (id) {
      setIsEditMode(true);
      loadTask(id);
    }
  }, [id]);

  const loadTask = async (taskId) => {
    try {
      setLoading(true);
      const task = await getTaskById(taskId);
      setTitle(task.title);
      setDescription(task.description || "");
    } catch (error) {
      console.error("Error al cargar la tarea:", error);
      alert("Error al cargar la tarea");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    //valida
    if (!title.trim()) {
      alert("El titulo es obligatorio");
      return;
    }

    try {
      setLoading(true);

      const taskData = {
        title: title.trim(),
        description: description.trim(),
      };

      if (isEditMode) {
        await updateTask(id, taskData);
        alert("Tarea actualizada correctamente");
      } else {
        await createTask(taskData);
        alert("Tarea creada correctamente");
      }

      navigate("/");
    } catch (error) {
      console.error("Error al guardar la tarea:", error);
      alert("Error al guardar la tarea");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  if (loading && isEditMode) {
    return (
      <div className="form-container">
        <h1>Cargando tarea...</h1>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>{isEditMode ? "✏️ Editar Tarea" : "➕ Nueva Tarea"}</h1>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title">
              Título <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Escribe el título de la tarea"
              maxLength={100}
              required
              disabled={loading}
            />
            <small className="form-help">Campo obligatorio</small>
          </div>

          <div className="form-group">
            <label htmlFor="description">
              Descripción <span className="optional">(opcional)</span>
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escribe una descripción (opcional)"
              rows={5}
              maxLength={500}
              disabled={loading}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={loading}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Guardando..." : isEditMode ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
