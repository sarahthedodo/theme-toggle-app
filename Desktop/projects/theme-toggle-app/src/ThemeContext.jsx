import { createContext, useContext,useState } from "react";

const themeContext = createContext();

export function useTheme() {
    return useContext(themeContext)    
}

export function ThemeProvider({children}){
    const [theme, setTheme] = useState("light");

    function toggleTheme(){
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }

    const value = {
        theme,
        toggleTheme,
    };

    return (
        <themeContext.Provider value = {value}> 
            {children}
        </themeContext.Provider>
    )
}