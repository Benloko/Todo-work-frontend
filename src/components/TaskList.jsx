import { useState, useEffect } from 'react';
import api from '../api/axios';
import TaskItem from './TaskItem';

export default function TaskList({ categories, taskToEdit, setTaskToEdit, refreshTrigger }) {
    const [tasks, setTasks]           = useState([]);
    const [pagination, setPagination] = useState({});
    const [filters, setFilters]       = useState({ status: '', category_id: '', search: '' });
    const [page, setPage]             = useState(1);

    // Recharger les tâches quand les filtres, la page ou le trigger changent
    useEffect(() => {
        fetchTasks();
    }, [filters, page, refreshTrigger]);

    const fetchTasks = async () => {
        const params = { page, ...filters };
        const res = await api.get('/tasks', { params });
        setTasks(res.data.data);
        setPagination(res.data);
    };

    const handleFilterChange = (e) => {
        // Réinitialiser la page à 1 à chaque changement de filtre
        setPage(1);
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="task-list-container">
            <h2>Mes Tâches</h2>

            {/* Barre de filtres */}
            <div className="filters">
                {/* Recherche par mot-clé */}
                <input
                    type="text"
                    name="search"
                    placeholder="🔍 Rechercher..."
                    value={filters.search}
                    onChange={handleFilterChange}
                />

                {/* Filtre par statut */}
                <select name="status" value={filters.status} onChange={handleFilterChange}>
                    <option value="">Toutes</option>
                    <option value="pending">En cours</option>
                    <option value="done">Terminées</option>
                </select>

                {/* Filtre par catégorie */}
                <select name="category_id" value={filters.category_id} onChange={handleFilterChange}>
                    <option value="">Toutes les catégories</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            {/* Liste des tâches */}
            {tasks.length === 0 ? (
                <p className="empty-msg">Aucune tâche trouvée.</p>
            ) : (
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onEdit={setTaskToEdit}
                        onRefresh={fetchTasks}
                    />
                ))
            )}

            {/* Pagination */}
            {pagination.last_page > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                    >
                        ← Précédent
                    </button>
                    <span>Page {page} / {pagination.last_page}</span>
                    <button
                        onClick={() => setPage(page + 1)}
                        disabled={page === pagination.last_page}
                    >
                        Suivant →
                    </button>
                </div>
            )}
        </div>
    );
}
