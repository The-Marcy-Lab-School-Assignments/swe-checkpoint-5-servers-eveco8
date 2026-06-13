// A helper for generating unique IDs
let id = 1;
const getId = () => id++;

// TODO: Create an in-memory "database" array with 2-3 starter pets.
// Each pet should have an id (from getId) and a name.

const pets = [
    { id: getId(), name: 'Lougi' },
    { id: getId(), name: 'Tony' },
    { id: getId(), name: 'Chica' }
]



// TODO: Create a new pet and add it to the array. Return the new pet.
module.exports.create = (name) => {
    const createPet = { id: getId(), name: name};
    pets.push(createPet);
    return {...createPet}
}

// TODO: Return a copy of all pets.
module.exports.list = () => {
    return [...pets]
}

// TODO: Find and return a single pet by its ID.
module.exports.find = (id) => {
    const findPet = pets.find(pet => pet.id === id)
    if(!findPet) return null
    return {...findPet}
}

// TODO: Update the name of a pet. Return the updated pet,
// or null if not found.
module.exports.update = (id, newName) => {
    const updatePet = pets.find(pet => pet.id === id)
    if(!updatePet) return null
    updatePet.name = newName
    return {...updatePet}
}

// TODO: Remove a pet from the array. Return the deleted pet,
// or null if not found.
module.exports.destroy = (id) => {
    const findPet = pets.find(pet => pet.id === id)
    const deletePet = pets.indexOf(findPet)
    if (!findPet) return null
    pets.splice(deletePet, 1)
    return {...findPet}
}
