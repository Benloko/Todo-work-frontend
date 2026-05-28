import api from '../api/axios';

export default function TaskItem({ task, onEdit, onRefresh }) {

    // Basculer le statut entre pending et done
    const toggleStatus = async () => {
        const newStatus = task.status === 'pending' ? 'done' : 'pending';
        await api.put(`/tasks/${task.id}`, { status: newStatus });
        onRefresh();
    };

    const handleDelete = async () => {
        if (!confirm('Supprimer cette tâche ?')) return;
        await api.delete(`/tasks/${task.id}`);
        onRefresh();
    };

    // Vérifie si la deadline est dépassée
    const isOverdue = task.deadline && task.status === 'pending'
        && new Date(task.deadline) < new Date();

    return (
        // La classe CSS change selon le statut pour le feedback visuel
        <div className={`task-item ${task.status === 'done' ? 'task-done' : ''} ${isOverdue ? 'task-overdue' : ''}`}>
            <div className="task-header">
                {/* Checkbox pour changer le statut instantanément */}
                <input
                    type="checkbox"
                    checked={task.status === 'done'}
                    onChange={toggleStatus}
                />
                <div className="task-info">
                    <h3 className={task.status === 'done' ? 'strikethrough' : ''}>
                        {task.title}
                    </h3>
                    {task.description && <p>{task.description}</p>}
                    <div className="task-meta">
                        {/* Badge catégorie */}
                        {task.category && (
                            <span className="badge-category">{task.category.name}</span>
                        )}
                        {/* Badge statut */}
                        <span className={`badge-status ${task.status}`}>
                            {task.status === 'done' ? 'Terminée' : 'En cours'}
                        </span>
                        {/* Deadline avec alerte si dépassée */}
                        {task.deadline && (
                            <span className={`badge-deadline ${isOverdue ? 'overdue' : ''}`}>
                                📅 {new Date(task.deadline).toLocaleDateString('fr-FR')}
                                {isOverdue && ' ⚠️ Dépassée'}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="task-actions">
                <button onClick={() => onEdit(task)} className="btn-edit">✏️</button>
                <button onClick={handleDelete} className="btn-delete">🗑️</button>
            </div>
        </div>
    );
}
