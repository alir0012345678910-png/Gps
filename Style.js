let map = L.map('map').setView([0, 0], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

let marker = L.marker([0, 0]).addTo(map);

let watchId = null;
let locked = false;

const lat = document.getElementById("lat");
const lng = document.getElementById("lng");
const status = document.getElementById("status");

document.getElementById("liveBtn").onclick = startTracking;
document.getElementById("lockBtn").onclick = lockLocation;
document.getElementById("cameraBtn").onclick = openCamera;

function startTracking(){

    if(!navigator.geolocation){
        alert("Geolocation is not supported.");
        return;
    }

    status.innerHTML = "Tracking...";

    watchId = navigator.geolocation.watchPosition(

        function(position){

            if(locked) return;

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            lat.innerHTML = latitude.toFixed(6);
            lng.innerHTML = longitude.toFixed(6);

            marker.setLatLng([latitude, longitude]);

            map.setView([latitude, longitude], 16);

        },

        function(error){
            status.innerHTML = "Location Error";
        },

        {
            enableHighAccuracy:true,
            maximumAge:0,
            timeout:5000
        }

    );

}

function lockLocation(){

    locked = !locked;

    if(locked){
        status.innerHTML = "Location Locked";
    }else{
        status.innerHTML = "Tracking...";
    }

}

async function openCamera(){

    const video = document.getElementById("camera");

    try{

        const stream = await navigator.mediaDevices.getUserMedia({
            video:true
        });

        video.srcObject = stream;
        video.style.display = "block";

    }catch(e){

        alert("Camera Permission Denied");

    }

}