import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Redirige vers /login si l'utilisateur n'est pas connecté
export default function PrivateRoute({ children }) {
    const { user } = useAuth();
    return user ? children : <Navigate to="/login" replace />;
}
