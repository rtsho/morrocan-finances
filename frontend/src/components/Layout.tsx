import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BarChart3, Star, Briefcase, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Threads from './Threads';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
      // Still navigate even if there's an error
      navigate('/');
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* <Threads
        color={[0.9, 0.3, 0.1]}
        amplitude={2.0}
        distance={1.0}
        enableMouseInteraction={true}
        className="opacity-70"
      /> */}
      <div className="relative z-10 min-h-screen bg-gradient-to-br from-stone-50/80 to-neutral-100/80">
      <nav className="glass-effect shadow-sm border-b border-white/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="p-2 rounded-xl gradient-hero group-hover:scale-105 transition-transform duration-200 shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">
                  InvestMaroc
                </span>
              </Link>
              
              <div className="hidden md:flex space-x-1">
                <Link
                  to="/"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${
                    isActive('/') 
                      ? 'bg-primary-500 text-white shadow-lg hover:bg-primary-600' 
                      : 'text-neutral-700 hover:text-primary-600 hover:bg-primary-50 border border-transparent hover:border-primary-200'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Tableau de Bord</span>
                </Link>
                
                {user && (
                  <>
                    <Link
                      to="/watchlist"
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${
                        isActive('/watchlist') 
                          ? 'bg-secondary-500 text-white shadow-lg hover:bg-secondary-600' 
                          : 'text-neutral-700 hover:text-secondary-600 hover:bg-secondary-50 border border-transparent hover:border-secondary-200'
                      }`}
                    >
                      <Star className="w-4 h-4" />
                      <span>Ma Liste</span>
                    </Link>
                    
                    <Link
                      to="/portfolio"
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md ${
                        isActive('/portfolio') 
                          ? 'bg-accent-500 text-white shadow-lg hover:bg-accent-600' 
                          : 'text-neutral-700 hover:text-accent-600 hover:bg-accent-50 border border-transparent hover:border-accent-200'
                      }`}
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Portefeuille</span>
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 px-3 py-2 rounded-lg glass-effect border border-white/40 text-sm text-neutral-700 shadow-sm">
                    <User className="w-4 h-4" />
                    <span className="font-medium">{user.email}</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-neutral-700 hover:text-danger-600 hover:bg-danger-50 border border-transparent hover:border-danger-200 transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="btn-primary px-6 py-2 rounded-lg text-sm font-semibold"
                >
                  Connexion
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      </div>
    </div>
  );
};

export default Layout;