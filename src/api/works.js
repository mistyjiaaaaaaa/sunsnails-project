// 作品集的CRUD管理

import mockWorks from './mock/worksData.js'

function delay(data, ms = 300) {
    return new Promise(resolve => setTimeout(()=>resolve(data),ms));
}

export async function getWorkByArtist(artistId) {
  const list = mockWorks.filter(w => w.artistId === artistId)
  return delay(list)
}

export async function createWork(workData) {
    const newWork = { id: Date.now(), ...workData};
    mockWorks.push(newWork); 
    return delay(newWork);
}
   
export async function updateWork(id, workData) {
    const work = mockWorks.find(w => w.id === id);
    if(work) Object.assign(work, workData)
        return delay(work)
}

export async function deleteWork (id) {
    const index = mockWorks.findIndex(x => x.id === id);
    if (index !== -1) mockWorks.splice(index, 1);
    return delay(true)
}
