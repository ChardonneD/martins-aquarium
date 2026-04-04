import { database } from "./aquariumData.js";

export function tipList(tips) {
    let tipHTML = "<ul class='tips'>";
    for (const tip of database.tips) {
       tipHTML += `<li class="tip">${tip.topic} ${tip.text}</li>`;
         }    
  tipHTML += "</ul>";
    return tipHTML;
}
//Create an exported function tipList that returns the HTML for the list of tips to be rendered in the DOM.
//Use a loop to generate the HTML for each tip. Render each tip as an <li class="tip"> element inside a <ul class="tips"> element.