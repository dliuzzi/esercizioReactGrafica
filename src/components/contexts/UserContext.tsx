import { createContext, useState } from "react";

export interface User {
    name: string;
    loggedIn: boolean;
}

interface UserContextType {
    user: User | null;
    login: (name: string) => void;
    logout: () => void;
}

export const UserContext = createContext<UserContextType>({
    user: null,
    login: () => { },
    logout: () => { },
});

interface UserProviderProps {
    children: React.ReactNode;
};

export function UserProvider({ children }: UserProviderProps) {
    const [user, setUser] = useState<User | null>(null)

    function login(name: string) {
        setUser({ name, loggedIn: true })
    }

    function logout() {
        setUser(null)
    }

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}