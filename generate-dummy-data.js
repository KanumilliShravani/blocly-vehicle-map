const fs = require('fs')

let lat  = 17.385044;
let lng = 78.486671;
let startTime = new Date("2024-07-20T10:00:00Z")
const points = [] 

for (i=0;i<20;i++){
  lat += (Math.random()+0.5) * 0.0005 
  lng += (Math.random()+0.5)* 0.0005 
  const timeStamp = new Date(startTime.getTime() + i * 10000).toISOString()

   points.push({
    latitude: parseFloat(lat.toFixed(6)),
    longitude: parseFloat(lng.toFixed(6)),
    timeStamp
  });
}
fs.writeFileSync("public/dummy-route.json", JSON.stringify(points, null, 2));
console.log("dummy-route.json created!!");