/*
import express from 'express'

const kiz = express();
const port = process.env.PORT || 3500;

//middleware
kiz.use(express.json());

//in memory username array
let userNames= [
    {id: 1, name: "kizito", city: "lagos"},
    {id: 2, name: "Abim", city: "Ogun"},
    {id: 3, name: "Favour", city: "Lekki"},
    {id: 4, name: "Emma", city: "Abuja"},
    {id: 5, name: "Shed", city: "Aso"},
    {id: 6, name: "Gacie", city: "Niger"}

];
//get the route
kiz.get('/', (req, res) => {
    return res.send({msg: "don't worry Kizito. You are save, the server is runing perfect correctly and in the right route server. I hope my english is correct though"})
});

//get the route for API
kiz.get('/api', (req, res) => {
    return res.send({msg: "don't worry Kizito. You are save, the server is runing perfect correctly and in the right route server. I hope my english is correct though"})
})



// get all user from the database
kiz.get('/api/users', (req, res) =>{
    const {filter, value } = req.query;

    if (filter && value) {
        const filtered = userNames.filter(user =>
    
    user[filter] &&
    user[filter].toString().toLowerCase().includes(value.toLowerCase()));
    return res.send(filtered);
}
  return res.send(userNames);
});

//get just a particular id
kiz.get('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const parsedId = parseInt(id);

    if (isNaN(parsedId))
        return res.status(400).send({msg: "user id is not valid"});

    const finduser = userNames.find(user => user.id === parsedId)
    
    if (!finduser) {
        return res.status(404).send({msg: `the user with id: ${parsedId}, doesn't exist`})
    }
    return res.send(finduser);
});

//okay now, this is for pushing and posting new id
kiz.post('/api/users', (req, res) => {
console.log(req.body);
const { body } = req;
const newUsers = {id: userNames[userNames.length -1].id + 1, ...body};
userNames.push(newUsers);
return res.status(200).send(newUsers);

});

//update part of the product with patch
kiz.patch('/api/users/:id', (req, res) =>{
    const {body, params: {id}} = req;
    const parsedId = parseInt(id);
    
    if (isNaN(parsedId))
        return res.status(400);

    const findUserIndex = userNames.findIndex((user) => user.id === parsedId);
    if (userNames === -1) return res.status(400);

    userNames[findUserIndex] = {
        ...userNames[findUserIndex], ...body
    };
    return res.status(200).send({msg: `You have succesfully created a new information`})
});


//delete for the in memory
kiz.delete('/api/users/:id', (req, res) =>{
    const {body, params: {id}} =req;
    const parsedId = parseInt(id);

    if (isNaN(parsedId))
        return res.status(400);

    const findUserIndex = userNames.findIndex((user) => user.id === parsedId);
    if (!findUserIndex === -1) 
        return res.status(404).send({msg: `${parsedId}, is not a valid id number`})

    userNames.splice(findUserIndex, 1);
    return res.status(200).send({msg: `${parsedId}, has been deleted successfully.`})

});

//calling the server on port 3500
kiz.listen(port, () => {
    console.log(`server is running on port: ${port}`)
})*/