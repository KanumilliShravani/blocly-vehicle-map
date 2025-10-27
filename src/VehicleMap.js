import { useEffect,useState,useRef } from "react";
import { MapContainer, TileLayer, Polyline} from 'react-leaflet';
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import { calculateSpeedKmH, } from "./utils";
import AnimatedMarker from './AnimatedMarker'


const INITIAL_CENTER = [17.385044, 78.486671];

const vehicleIcon = L.divIcon({
    className: 'text-2xl',
    html: '<span class="text-red-600">🚗</span>',
    iconSize: [24, 24]
});


const VehicleMap = () => {
   const [routeData,setRouteData] = useState([])
   const [currentIndex, setCurrentIndex] = useState(0);
const [isPlaying, setIsPlaying] = useState(false);
const intervalRef = useRef(null);
  
   
   useEffect(() => {
     const loadData = async () => {
        try {
          const response = await fetch("/dummy-route.json")
          const data = await response.json()
          console.log(data,"data")

          setRouteData(data.map(each => ({
            lat: each.latitude, 
            lng: each.longitude,
            timeStamp : each.timeStamp,
          })))
        }
        catch(err){
            console.log("Error Loading Route Data:",err)
        }
     }
     loadData()
    
   
   },[])
   
   useEffect(() => {
         const playPause = () => {
           if (isPlaying && routeData.length > 0 && currentIndex < routeData.length - 1) {
        intervalRef.current = setInterval(() => {
            setCurrentIndex(prevIndex => prevIndex + 1);
        }, 2000); // Update every 2 seconds (2000ms)
     } 
      // Cleanup function to clear the interval when component unmounts or state changes
    return () => clearInterval(intervalRef.current);
    }
    playPause()
   },[isPlaying,routeData,currentIndex])
  
   const currentPosition = routeData[currentIndex] || routeData[0];

   const togglePlay = () => setIsPlaying(!isPlaying);
const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
};

 

    return(
       <div className="h-screen w-full mx-auto border-solid border-green-400 border-4">
        <MapContainer  center={INITIAL_CENTER} zoom={13} scrollWheelZoom={false}  className="h-full w-full z-0">
           <TileLayer
            attribution='&copy; <a href="[http://osm.org/copyright](http://osm.org/copyright)">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {routeData.length > 0 && (
            <Polyline
    pathOptions={{ color: 'red', weight: 5, opacity: 0.8 }}
    positions={routeData.length > 0 ? routeData.slice(0, currentIndex + 1).map(p => [p.lat, p.lng]) : []}
/>
        )}
        {
          routeData.length > 0 &&(
                   <AnimatedMarker    position={[currentPosition.lat, currentPosition.lng]}
    icon={vehicleIcon}

/>
 
          )
        }
   
        </MapContainer>
        <div className="absolute top-4 right-4 z-[1000] p-4 bg-white shadow-xl rounded-lg w-full max-w-xs md:max-w-sm">
    <h2 className="text-lg font-bold mb-3">Vehicle Status</h2>
    <div className="space-y-1 text-sm">
        <p>Coordinate: <span className="font-mono text-blue-600">{routeData.length>0 && currentPosition.lat?.toFixed(6)}
          , {routeData.length>0 &&currentPosition.lng?.toFixed(6)}</span></p>
        <p>Timestamp:
            <span className="font-medium text-gray-700">
                {routeData.length>0 &&currentPosition.timeStamp ? new Date(currentPosition.timeStamp).toISOString() : 'N/A'}
            </span>
        </p>
        {/* Speed calculation function goes here, returning the formatted speed */}
        <p>Speed: <span className="font-medium text-gray-700">{calculateSpeedKmH(currentIndex, routeData)} km/h</span></p>
    </div>

    <div className="mt-4 flex gap-2">
        <button
            onClick={togglePlay}
            className="flex-1 px-4 py-2 text-white font-semibold rounded-lg transition"
            style={{ backgroundColor: isPlaying ? '#ef4444' : '#22c55e' }}
        >
            {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
            onClick={resetSimulation}
            className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition"
        >
            Reset
        </button>
    </div>
</div>
       </div>
    )
}

export default VehicleMap