
// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// type User = {
//   email: string;
//   fullName: string;
//   isAdmin: boolean;
// };

// type AuthContextType = {
//   user: User | null;
//   isAuthenticated: boolean;
//   isAdmin: boolean;
//   login: (email: string, fullName: string, isAdmin: boolean) => void;
//   logout: () => void;
//   loading: boolean;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const storedEmail = localStorage.getItem('userEmail');
//     const storedName = localStorage.getItem('userName');
//     const storedIsAdmin = localStorage.getItem('isAdmin') === 'true';
    
//     if (storedEmail && storedName) {
//       setUser({ email: storedEmail, fullName: storedName, isAdmin: storedIsAdmin });
//     }
//     setLoading(false);
//   }, []);

//   const login = (email: string, fullName: string, isAdmin: boolean) => {
//     setUser({ email, fullName, isAdmin });
//     localStorage.setItem('userEmail', email);
//     localStorage.setItem('userName', fullName);
//     localStorage.setItem('isAdmin', String(isAdmin));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('userEmail');
//     localStorage.removeItem('userName');
//     localStorage.removeItem('isAdmin');
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       user, 
//       isAuthenticated: !!user, 
//       isAdmin: user?.isAdmin || false,
//       login, 
//       logout, 
//       loading 
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
  
// };


// this file helps to manage the authentication state of the user. it provides a context that can be used throughout the application to access the user's authentication status, role, 
// and other relevant information. it also provides functions to log in and log out the user, as well as to persist the user's authentication state across page reloads using local storage.


import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type User = {
  email: string;
  fullName: string;
  isAdmin: boolean;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, fullName: string, isAdmin: boolean) => void;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedName = localStorage.getItem('userName');
    const storedIsAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (storedEmail && storedName) {
      setUser({ email: storedEmail, fullName: storedName, isAdmin: storedIsAdmin });
    }
    setLoading(false);
  }, []);

  const login = (email: string, fullName: string, isAdmin: boolean) => {
    setUser({ email, fullName, isAdmin });
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', fullName);
    localStorage.setItem('isAdmin', String(isAdmin));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isAdmin');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isAdmin: user?.isAdmin || false,
      login, 
      logout, 
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};