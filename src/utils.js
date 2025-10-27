import {getDistance} from 'geolib'

export function calculateSpeedKmH(currentIndex, routeData) {
    if (currentIndex === 0 || routeData.length <= 1) return '0.00';

    const currPoint = routeData[currentIndex];
    const prevPoint = routeData[currentIndex - 1];

    if (!prevPoint || !currPoint) return '0.00';

    const distanceKm = getDistance(
        prevPoint.lat, prevPoint.lng,
        currPoint.lat, currPoint.lng
    );

    const timeDeltaMs = new Date(currPoint.timeStamp).getTime() - new Date(prevPoint.timeStamp).getTime();
    const timeDeltaHours = timeDeltaMs / (1000 * 60 * 60); // Convert ms to hours

    if (timeDeltaHours <= 0) return 'N/A';

    const speed = distanceKm / timeDeltaHours; // Speed in km/h
    return speed.toFixed(2);
}
