import { database } from './aquariumData.js';

export const mostHolyFish = () => {
    // Array created for divisible by 3
    const holyFish = []
    //loop through the fish array and if the fish is divisible by 3 add it to the holyFish array
   for (const fish of database.fish) {
    if (fish.length % 3 === 0) {
        holyFish.push(fish)
    }
}
    return holyFish // return the holyFish array
}

export const soldierFish = () => {
    // Array created for divisible by 5
    const soldierFish = [] 
    // loop through the fish array and if the fish is a divisible by 5 add it to the soldierFish array
    for (const fish of database.fish) {
        // if the fish is a divisible by 5 add it to the soldierFish array
        if (fish.length % 5 === 0) {
        soldierFish.push(fish)
    }
}
     return soldierFish // return the soldierFish array
}

export const regularFish = () => {
    // Array created for fish not divisible by 3 or 5
    const regularFish = []
    // loop through the fish array and if the fish is not divisible by 3 or 5 add it to the regularFish array
    for (const fish of database.fish) {
        // the divibility is defined by percent sign and if the fish is not divisible by 3 or 5 add it to the regularFish array
        if (fish.length % 3 !== 0 && fish.length % 5 !== 0) {
        regularFish.push(fish)
    }
    }
    return regularFish // return the regularFish array
}