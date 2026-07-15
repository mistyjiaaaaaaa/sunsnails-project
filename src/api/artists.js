import mockArtists from './mock/artistsData';

function delay(data, ms = 300) {
    return new Promise(resolve => setTimeout(() => resolve(data), ms));
}
export async function updateArtist(id, data){
    const artist = mockArtists.find(a => a.id === id);
    if(artist) Object.assign(artist, data);
    return delay(artist);
}