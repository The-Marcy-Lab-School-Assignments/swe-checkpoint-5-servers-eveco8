// TODO: Import the Pet model
const petModel = require('../models/petModel.js')


// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
  const { name } = req.body
    if(!name) {
    return res.status(400).send({ message: 'Please input name'})
  }
  const createPet = petModel.create(name)
  res.status(201).send(createPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  res.send(petModel.list());
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
  const { id } = req.params;
  const findPet = petModel.find(Number(id));
  if (!findPet) {
    return res.status(404).send({ message: `No pet with id - ${id}` })
  };
  res.send(findPet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
  const { id } = req.params;
  const { name } = req.body;
  const updatePet = petModel.update(Number(id), name);
  if (!updatePet) {
    return res.status(404).send({ message: `No pet with id - ${id}` })
  };
  if (!name) {
    return res.status(400).send({ message: 'Please input name'})
  };
  res.send(updatePet);
};

module.exports.destroyPet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const { id } = req.params
  const deletePet = petModel.destroy(Number(id))
  if (!deletePet) {
    return res.status(404).send({ message: `No pet with id - ${id}` })
  }
  res.send(deletePet);
};
