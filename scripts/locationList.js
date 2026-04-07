import { database } from "./aquariumData.js";

export function locationList(locations) {
    let locationHTML = "<article class='locations'>";
    for (const location of database.locations) {
       locationHTML += `<section class="location-card">${location.name}, ${location.country}</section>`;
         }    
        locationHTML += "</article>";
    return locationHTML;
}