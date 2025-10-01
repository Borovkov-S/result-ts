import { createContext, useContext, useState, type ReactNode } from "react";
import type { User } from "../types";

const UserContext = createContext<{user: User | null, createUser: (user: User) => void} | null>(null);

interface UserProviderProps {
    children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    return (
        <UserContext.Provider value={{ user, createUser: setUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext)
    if (context === null) {
        throw new Error ("useUser must be used within a UserProvider")
    }
    return context
}