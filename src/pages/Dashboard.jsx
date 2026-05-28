import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import CategoryManager from '../components/CategoryManager';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

export default function Dashboard() {
    const { user, logout } = useAuth();

    const [categories, setCategories]     = useState([]);
    const [taskToEdit, setTaskToEdit]     = useState(null);
    // refreshTrigger : on l'incrémente pour forcer TaskList à recharger
    const [refreshTrigger, setRefresh]    = useState(0);

    const handleTaskDone = () => {
        setTaskToEdit(null);
        // Déclenche un rechargement de la liste des tâches
        setRefresh((prev) => prev + 1);
    };

    return (
        <div className="dashboard">

            {/* Header */}
            <header className="dashboard-header">
                <h1>📝 Todo App</h1>
                <div className="user-info">
                    <span>Bonjour, <strong>{user?.name}</strong> 👋</span>
                    <button onClick={logout} className="btn-logout">Se déconnecter</button>
                </div>
            </header>

            <div className="dashboard-body">

                {/* Colonne gauche : catégories + formulaire tâche */}
                <aside className="dashboard-sidebar">
                    <CategoryManager onCategoriesChange={setCategories} />
                    <TaskForm
                        categories={categories}
                        taskToEdit={taskToEdit}
                        onDone={handleTaskDone}
                    />
                </aside>

                {/* Colonne droite : liste des tâches avec filtres */}
                <main className="dashboard-main">
                    <TaskList
                        categories={categories}
                        taskToEdit={taskToEdit}
                        setTaskToEdit={setTaskToEdit}
                        refreshTrigger={refreshTrigger}
                    />
                </main>

            </div>
        </div>
    );
}
