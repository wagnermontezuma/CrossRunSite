
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MenuIcon from './icons/MenuIcon';
import XIcon from './icons/XIcon';
import UserIcon from './icons/UserIcon';

const navigation = [
  { name: 'Início', href: '/' },
  { name: 'Nossa História', href: '/historia' },
  { name: 'Eventos', href: '/eventos' },
  { name: 'Galeria', href: '/galeria' },
  { name: 'Junte-se a Nós', href: '/junte-se' },
];

const Header: React.FC = () => {
  const { isLoggedIn, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string =>
    `text-sm font-semibold leading-6 transition-colors duration-200 ${
      isActive ? 'text-primary' : 'text-typography hover:text-primary'
    }`;

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-background/80 backdrop-blur-sm">
      <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="sr-only">CrossRun Team Six</span>
            <h1 className="font-rajdhani text-2xl font-bold tracking-tighter text-white">
              CrossRun<span className="text-primary">.Six</span>
            </h1>
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <NavLink key={item.name} to={item.href} className={navLinkClasses}>
              {item.name}
            </NavLink>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          {isLoggedIn ? (
            <Link to="/perfil" className="flex items-center gap-x-2 text-sm font-semibold leading-6 text-typography hover:text-primary">
              <img src={user?.profilePictureUrl} alt="Perfil" className="h-8 w-8 rounded-full" />
              <span>{user?.name}</span>
            </Link>
          ) : (
            <Link to="/login" className="text-sm font-semibold leading-6 text-typography hover:text-primary">
              Log in <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
            <div className="flex items-center justify-between">
              <Link to="/" className="-m-1.5 p-1.5">
                 <h1 className="font-rajdhani text-2xl font-bold tracking-tighter text-white">
                    CrossRun<span className="text-primary">.Six</span>
                </h1>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-400"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/25">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-typography hover:bg-gray-800 hover:text-primary"
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
                <div className="py-6">
                  {isLoggedIn ? (
                     <Link to="/perfil" onClick={() => setMobileMenuOpen(false)} className="-mx-3 flex items-center gap-x-3 rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-typography hover:bg-gray-800 hover:text-primary">
                        <UserIcon className="h-6 w-6"/>
                        Meu Perfil
                    </Link>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-typography hover:bg-gray-800 hover:text-primary"
                    >
                      Log in
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
