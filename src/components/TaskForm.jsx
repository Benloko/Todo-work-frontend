import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function TaskForm({ categories, taskToEdit, onDone }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        category_id: '',
        deadline: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Si on est en mode édition, pré-remplir le formulaire
    useEffect(() => {
        if (taskToEdit) {
            setForm({
                title:       taskToEdit.title,
                description: taskToEdit.description || '',
                category_id: taskToEdit.category_id || '',
                deadline:    taskToEdit.deadline || '',
            });
        }
    }, [taskToEdit]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.title.trim()) return setError('Le titre est obligatoire.');

        try {
            setLoading(true);
            if (taskToEdit) {
                // Mode édition
                await api.put(`/tasks/${taskToEdit.id}`, form);
            } else {
                // Mode création
                await api.post('/tasks', form);
            }
            // Réinitialiser le formulaire et notifier le parent
            setForm({ title: '', description: '', category_id: '', deadline: '' });
            onDone();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="task-form-container">
            <h2>{taskToEdit ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>

            {error && <p className="error-msg">{error}</p>}

            <form onSubmit={handleSubmit} className="task-form">
                <input
                    type="text"
                    name="title"
                    placeholder="Titre de la tâche"
                    value={form.title}
                    onChange={handleChange}
                />
                <textarea
                    name="description"
                    placeholder="Description (optionnelle)"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                />

                {/* Sélection de la catégorie */}
                <select name="category_id" value={form.category_id} onChange={handleChange}>
                    <option value="">-- Aucune catégorie --</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>

                {/* Bonus : date limite */}
                <input
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={handleChange}
                />

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? 'Chargement...' : taskToEdit ? 'Modifier' : 'Ajouter'}
                    </button>
                    {taskToEdit && (
                        <button type="button" onClick={onDone} className="btn-cancel">
                            Annuler
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
