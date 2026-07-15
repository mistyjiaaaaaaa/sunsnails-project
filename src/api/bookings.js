import mockBookings from './mock/bookingsData.js'

function delay(data, ms = 300) {
    return new Promise(resolve => setTimeout(() => {
        resolve(data);
    }, ms))       
}

export async function createBooking(bookingData) {
    const newBooking = {
        id: Date.now(),
        ...bookingData,
        status: 'pending',
        createAt: new Date().toISOString()
    }  
    mockBookings.push(newBooking);
    return delay(newBooking);
}

export async function getBookings () {
    return delay(mockBookings);
}

export async function updateBookingStatus (id, status) {
    const booking = mockBookings.find(b => b.id === id);
    if(booking) booking.status = status;
    return delay(booking);
}

export async function assignBooking(id, artistId) {
    const booking = mockBookings.find(b => b.id === id);
    if(booking) {
        booking.status = 'pending';
        booking.assignedArtist = artistId;
    }
    return delay(booking);
}

export async function getUnassignedBookings() {
    const list = mockBookings.filter(b => b.status === 'unassigned');
    return delay(list);
}