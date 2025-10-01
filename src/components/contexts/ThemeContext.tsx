import { createContext, useState } from "react";

export type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
    theme: 'dark',
    toggleTheme: () => { },
});

interface ThemeProviderProps {
    children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
    const initialTheme: Theme = localStorage.getItem("theme") as Theme || "dark"
    const [theme, setTheme] = useState(initialTheme)

    function toggleTheme() {
        const newTheme = theme === "dark" ? "light" : "dark"
        localStorage.setItem("theme", newTheme)
        setTheme(newTheme)
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
