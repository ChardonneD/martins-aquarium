import { database } from './aquariumData.js';

export const fishList = () => {
    // Generate an HTML representation of each fish
    return database.fish.map(fish => `
        <div class="fish-card">
            <img src="${fish.image}" alt="${fish.name}">
            <h3>${fish.name}</h3>
            <p><strong>Species:</strong> ${fish.species}</p>
            <p><strong>Length:</strong> ${fish.length} inches</p>
            <p><strong>Location:</strong> ${fish.location}</p>
            <p><strong>Diet:</strong> ${fish.diet}</p>
        </div>
    `).join('');
};