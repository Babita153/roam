import { usePersistedState } from '@/hooks';
import React, { createContext, useContext } from 'react'

export type Journey = {
    id: string;
    title: string;
    destination: string;
    dates: string;
    notes: string;
};

type JourneyType = {
    items: Journey[];
    addJourney: (journey: any) => void;
    deleteJourney: (id: any) => void;
};

const JourneyContext = createContext<JourneyType>({} as JourneyType);

export const JourneyProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = usePersistedState<Journey[]>('ROAM_JOURNEY',[]);

    const addJourney = (journey: any) => {
      setItems((prev) => [journey, ...prev]);
    };

    const deleteJourney = (id: any) => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
      <JourneyContext.Provider value={{ items, addJourney, deleteJourney}}>
        {children}
      </JourneyContext.Provider>
    );
};

export const useJourneyContext = () => useContext(JourneyContext);
