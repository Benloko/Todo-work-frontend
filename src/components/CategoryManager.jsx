import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function CategoryManager({ onCategoriesChange }) {
    const [categories, setCategories] = useState([]);
    const [name, setName]             = useState('');
    const [editId, setEditId]         = useState(null);
    const [error, setError]           = useState('');

    // Charger les catégories au montage du composant
    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        const res = await api.get('/categories');
        setCategories(res.data);
        // Remonte les catégories au Dashboard pour le formulaire de tâche
        onCategoriesChange(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) return setError('Le nom est obligatoire.');

        try {
            if (editId) {
                // Mode édition : on met à jour la catégorie existante
                await api.put(`/categories/${editId}`, { name });
            } else {
                // Mode création
                await api.post('/categories', { name });
            }
            setName('');
            setEditId(null);
            fetchCategories();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur.');
        }
    };

    const handleEdit = (cat) => {
        // Pré-remplir le champ avec le nom de la catégorie à modifier
        setEditId(cat.id);
        setName(cat.name);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer cette catégorie ?')) return;
        await api.delete(`/categories/${id}`);
        fetchCategories();
    };

    const handleCancel = () => {
        setEditId(null);
        setName('');
        setError('');
    };

    return (
        <div className="category-manager">
            <h2>Catégories</h2>

            {error && <p className="error-msg">{error}</p>}

            {/* Formulaire création / édition */}
            <form onSubmit={handleSubmit} className="category-form">
                <input
                    type="text"
                    placeholder="Nom de la catégorie"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button type="submit">{editId ? 'Modifier' : 'Ajouter'}</button>
                {editId && (
                    <button type="button" onClick={handleCancel} className="btn-cancel">
                        Annuler
                    </button>
                )}
            </form>

            {/* Liste des catégories */}
            <ul className="category-list">
                {categories.map((cat) => (
                    <li key={cat.id}>
                        <span>{cat.name}</span>
                        <div>
                            <button onClick={() => handleEdit(cat)} className="btn-edit">✏️</button>
                            <button onClick={() => handleDelete(cat.id)} className="btn-delete">🗑️</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
