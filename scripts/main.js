import { fishList } from './fishList.js'
import { tipList } from './tipList.js'
import { locationList } from './locationList.js'
import { mostHolyFish, soldierFish, regularFish } from './filterfish.js'

// Generate the fish list
const fishHTML = fishList()

// Generate the care tips
const tipHTML = tipList()

// Generate the location list
const locationHTML = locationList()

// Generate the filtered fish lists
const holyFishHTML = fishList(mostHolyFish())
const soldierFishHTML = fishList(soldierFish())
const regularFishHTML = fishList(regularFish()) 

//DOM reference for the fish list
const splashDOM = document.getElementById('fishList')

// Render each HTML string to the correct DOM element
document.getElementById('fishList').innerHTML = `
${holyFishHTML}
${soldierFishHTML}
${regularFishHTML}`

document.getElementById('tipList').innerHTML = tipHTML
document.getElementById('locationList').innerHTML = locationHTML
//splashDOM.innerHTML = `${holyFishHTML}${soldierFishHTML}${regularFishHTML}`