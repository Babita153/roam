import { Journey, useJourneyContext } from '@/context/JourneyContext';
// import { addJourney, deleteJourney, Journey } from '../screens/redux/journeySlice';
// import { useAppDispatch, useAppSelector } from './index';

export const useJourney = () => {
    const { items, addJourney, deleteJourney } = useJourneyContext();

    const saveJourney = (newJourney: Journey) => addJourney(newJourney);
    const removeJourney = (id: string) => deleteJourney(id);

    return { journey: items, saveJourney, removeJourney };
};



// const dispatch = useAppDispatch();
// const journey = useAppSelector(state => state.journey.items);

// const saveJourney = (journey: Journey) => dispatch(addJourney(journey));
// const removeJourney = (id: string) => dispatch(deleteJourney(id));