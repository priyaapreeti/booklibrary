import Keycloak from "keycloak-js";
import { createContext, useContext, useEffect, useState } from "react";

interface User {
  id: string;
  userName: string;
  email?: string;
  name?: string;
  roles?: string[];
}
interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  initialized: boolean;
  login: () => void;
  logout: () => void;
  register: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

const keyCloak = new Keycloak({
  url: "http://localhost:8081",
  realm: "LibraryKeyCloak",
  clientId: "public-client",
});

interface AuthProviderProps {
  children: React.ReactNode;
}
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initKeyCloak = async () => {
      try {
        const auth = await keyCloak.init({
          onLoad: "check-sso",
          silentCheckSsoRedirectUri:
            window.location.origin + "/silent-check-sso.html",
          pkceMethod: "S256",
        });
        setIsAuthenticated(auth);
        setInitialized(true);

        if (auth && keyCloak.token) {
          setToken(keyCloak.token);
          localStorage.setItem("token", keyCloak.token);
          const tokenPayload = JSON.parse(atob(keyCloak.token.split(".")[1]));
          setUser({
            id: tokenPayload.sub,
            userName: tokenPayload.preferred_username || tokenPayload.sub,
            email: tokenPayload.email,
            name: tokenPayload.name,
            roles: tokenPayload.realm_access?.roles || [],
          });
          keyCloak.onTokenExpired = () => {
            keyCloak
              .updateToken(70)
              .then((refreshed) => {
                if (refreshed && keyCloak.token) {
                  setToken(keyCloak.token);
                  localStorage.setItem("token", keyCloak.token);
                }
              })
              .catch(() => {
                console.error("Failed to refresh Token");
                logout();
              });
          };
        } else {
          localStorage.removeItem("token");
        }
      } catch (error) {
        console.error("Failed to initialize keycloak", error);
        setInitialized(true);
      }
    };
    initKeyCloak();
  }, []);
  const login = () => {
    keyCloak.login();
  };
  const register = () => {
    keyCloak.register();
  };
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    keyCloak.logout();
  };
  const contextValue: AuthContextType = {
    isAuthenticated,
    token,
    user,
    initialized,
    login,
    logout,
    register,
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("UseAuth must be used within an Auth provider");
  }
  return context;
};
