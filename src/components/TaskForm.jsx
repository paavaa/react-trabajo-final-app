import { useState, useEffect } from "react";
import "../styles/TaskForm.css";

function TaskForm({ initialData, onSubmit, onCancel, isLoading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState("");

  // cargar datos iniciales si hay
  useEffect(() => {
    if (initialData) {
      if (initialData.title) {
        setTitle(initialData.title);
      }
      if (initialData.description) {
        setDescription(initialData.description);
      }
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // validar el titulo
    let error = false;
    if (title.trim() === "") {
      setTitleError("El título es obligatorio");
      error = true;
    } else if (title.trim().length < 3) {
      setTitleError("El título debe tener al menos 3 caracteres");
      error = true;
    }

    if (error) {
      return;
    }

    // enviar datos
    const taskData = {
      title: title.trim(),
      description: description.trim(),
    };

    onSubmit(taskData);
  };

  const changeTitleInput = (e) => {
    setTitle(e.target.value);
    // limpiar error cuando escribe
    if (titleError !== "") {
      setTitleError("");
    }
  };

  const changeDescriptionInput = (e) => {
    setDescription(e.target.value);
  };

  const handleCancel = () => {
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="task-form-component">
      <div className="form-field">
        <label htmlFor="task-title">
          Título <span className="required">*</span>
        </label>
        <input
          type="text"
          id="task-title"
          value={title}
          onChange={changeTitleInput}
          placeholder="Ej: Completar informe de ventas"
          maxLength={100}
          disabled={isLoading}
          className={titleError ? "error" : ""}
        />
        {titleError && <span className="error-message">{titleError}</span>}
        <small className="field-help">Mínimo 3 caracteres, máximo 100</small>
      </div>

      <div className="form-field">
        <label htmlFor="task-description">
          Descripción <span className="optional">(opcional)</span>
        </label>
        <textarea
          id="task-description"
          value={description}
          onChange={changeDescriptionInput}
          placeholder="Describe la tarea en detalle..."
          rows={6}
          maxLength={500}
          disabled={isLoading}
        />
        <small className="field-help">
          Máximo 500 caracteres ({description.length}/500)
        </small>
      </div>

      <div className="form-buttons">
        <button
          type="button"
          onClick={handleCancel}
          className="btn-secondary"
          disabled={isLoading}
        >
          Cancelar
        </button>
        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Guardando...
            </>
          ) : initialData ? (
            "Actualizar Tarea"
          ) : (
            "Crear Tarea"
          )}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
