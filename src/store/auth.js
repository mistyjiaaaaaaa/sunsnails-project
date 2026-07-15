import artistsData from '@/api/mock/artistsData';
import { ref } from 'vue';

export const isLoggedIn = ref(false);
export const currentArtist = ref(null);

export function login(username, password) {
    const artist = artistsData.find(a => a.username === username);
    if(artist && password) {
        isLoggedIn.value = true;
        currentArtist.value = artist;
        return true;
    }
    return false; 
}

export function logout() {
    isLoggedIn.value = false;
    currentArtist.value = null;
}