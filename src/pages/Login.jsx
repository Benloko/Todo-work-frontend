import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation côté client
        if (!form.email || !form.password) {
            return setError('Email et mot de passe obligatoires.');
        }

        try {
            setLoading(true);
            await login(form);
            navigate('/dashboard');
        } catch (err) {
            const msg = err.response?.data?.message || 'Une erreur est survenue.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Connexion</h1>

                {error && <p className="error-msg">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Mot de passe"
                        value={form.password}
                        onChange={handleChange}
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? 'Chargement...' : 'Se connecter'}
                    </button>
                </form>

                <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
            </div>
        </div>
    );
}
