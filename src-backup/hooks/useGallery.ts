import { GalleryPhoto, useGalleryContext} from '@/context/GalleryContext';
// import { addPhoto, deletePhoto, GalleryPhoto } from '../screens/redux/gallerySlice';
// import { useAppDispatch, useAppSelector } from './index';

export const useGallery = () => {
    const { items, addPhoto, deletePhoto} = useGalleryContext();

    const savePhoto = (photo: GalleryPhoto) => addPhoto(photo);
    const removePhoto = (id: string) => deletePhoto(id);

    return { photos: items, savePhoto, removePhoto, };

};

// const dispatch = useAppDispatch();
// const photos = useAppSelector(state => state.gallery.items);

// const savePhoto = (photo: GalleryPhoto) => dispatch(addPhoto(photo));
// const removePhoto = (id: string) => dispatch(deletePhoto(id));