import "../styles/TaskItem.css";

function TaskItem({ task, onEdit, onDelete }) {
  // convertir fecha de firebase a texto
  const formatDate = (timestamp) => {
    if (!timestamp) {
      return "Fecha no disponible";
    }

    try {
      const date = timestamp.toDate();
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "Fecha no disponible";
    }
  };

  // revisar si la tarea fue actualizada
  let fueActualizada = false;
  if (task.updatedAt && task.createdAt) {
    if (task.createdAt.seconds !== task.updatedAt.seconds) {
      fueActualizada = true;
    }
  }

  const clickEditar = () => {
    onEdit(task.id);
  };

  const clickEliminar = () => {
    onDelete(task.id);
  };

  return (
    <div className="task-item">
      <div className="task-item-content">
        <h3 className="task-item-title">{task.title}</h3>

        {task.description && (
          <p className="task-item-description">{task.description}</p>
        )}

        <div className="task-item-meta">
          <span className="task-item-student" title="ID del estudiante">
            Estudiante: {task.studentId}
          </span>
          <span className="task-item-date" title="Fecha de creación">
            Creado: {formatDate(task.createdAt)}
          </span>
        </div>

        {fueActualizada && (
          <div className="task-item-updated">
            <span title="Última actualización">
              Actualizado: {formatDate(task.updatedAt)}
            </span>
          </div>
        )}
      </div>

      <div className="task-item-actions">
        <button onClick={clickEditar} className="btn-edit" title="Editar tarea">
          Editar
        </button>
        <button
          onClick={clickEliminar}
          className="btn-delete"
          title="Eliminar tarea"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
