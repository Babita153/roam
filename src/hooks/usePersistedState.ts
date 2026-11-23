import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react'

export const usePersistedState = <T>(key: string, defaultValue: T) => {    //T automatically adapts to whatever type you pass into defaultValue
    const [state, setState] = useState<T>(defaultValue);
    const [isLoaded, setIsLoaded] = useState<boolean>(false);

    useEffect(() => {
        const loadData = async() => {
            try{
                const savedValue = await AsyncStorage.getItem(key);    //get (App Opens → Loads Saved Data)
                if(savedValue !== null) {setState(JSON.parse(savedValue))}
            } catch(error) {
                console.log(`Error loading ${key}:`, error);
            } finally {
                setIsLoaded(true);
            }
        };
        loadData();
    }, [key]);

    const setPersistedState = (value: T | ((prev: T) => T)) => {
        setState((prev) => {
            const nextValue = value instanceof Function ? value(prev): value;
            AsyncStorage.setItem(key, JSON.stringify(nextValue)).catch((error) => console.log(`Error saving ${key}:`, error));      //store (Saves Backup Copy to Phone Disk)
            return nextValue;
        });
    };

    return [state, setPersistedState, isLoaded] as const;
};
