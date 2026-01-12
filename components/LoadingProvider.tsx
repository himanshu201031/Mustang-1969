"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface LoadingContextType {
    progress: number;
    isLoaded: boolean;
    setProgress: (progress: number) => void;
    setLoaded: (loaded: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
    const [progress, setProgressState] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    const setProgress = useCallback((p: number) => {
        setProgressState(p);
    }, []);

    const setLoaded = useCallback((l: boolean) => {
        setIsLoaded(l);
    }, []);

    return (
        <LoadingContext.Provider value={{ progress, isLoaded, setProgress, setLoaded }}>
            {children}
        </LoadingContext.Provider>
    );
}

export function useLoading() {
    const context = useContext(LoadingContext);
    if (context === undefined) {
        throw new Error("useLoading must be used within a LoadingProvider");
    }
    return context;
}
