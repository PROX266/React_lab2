import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="container">
            <h2>Панель управления</h2>
            <p>Вы успешно вошли как: <strong>{user.email}</strong></p>
            <p>Здесь отображаются ваши купленные ключи и персональные скидки.</p>
        </div>
    );
}