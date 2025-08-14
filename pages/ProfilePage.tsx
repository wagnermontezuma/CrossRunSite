
import React, { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const ProfilePage: React.FC = () => {
    const { user, isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return null; // or a loading spinner
    }

    return (
        <PageWrapper title={`Bem-vindo, ${user.name}!`}>
            <div className="mx-auto max-w-lg bg-gray-900/50 p-8 rounded-lg border border-gray-800 text-center shadow-lg shadow-black/20">
                <img
                    className="h-32 w-32 rounded-full mx-auto ring-4 ring-primary"
                    src={user.profilePictureUrl}
                    alt="Foto de perfil"
                />
                <h2 className="mt-6 text-2xl font-bold text-white font-rajdhani">{user.name}</h2>
                <p className="mt-2 text-md text-gray-400">{user.email}</p>

                <div className="mt-8 border-t border-gray-700 pt-8 space-y-4">
                    <button
                        type="button"
                        className="w-full rounded-md bg-primary/20 px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-primary/30 transition-colors"
                    >
                        Editar Perfil
                    </button>
                     <button
                        onClick={handleLogout}
                        type="button"
                        className="w-full rounded-md bg-accent/20 px-3.5 py-2.5 text-sm font-semibold text-accent shadow-sm hover:bg-accent/30 transition-colors"
                    >
                        Sair (Logout)
                    </button>
                </div>
            </div>
        </PageWrapper>
    );
};

export default ProfilePage;
