const User = require('../models/User');
const Request = require('../models/Request')

const getUsers = async (request, response) => {
    try {
      const users = await User.find();
      if (users && users.length > 0) {
        response.status(200).json({ users: users });
      } else {
        response.status(404).json({ msg: "No users found" });
      }
    } catch (error) {
      console.error(error);
      response.status(500).json({ message: "Error on getting users" });
    }
};

const getUserById = async (req, res) => {
    const id = req.params.id;
    try{
        const user = await User.findById(id);
        if(!user){
            return res.status(404).json({"message": "User not found"})
        }
        res.status(200).json({"message": "User found", "User": user})
    }catch(error){
        console.log(error)
        res.status(500).json({"message": "Error on finding user"})
    }
}

const addAdmin = async (req, res) => {
    const userId = req.params.id;
    try{
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({"message": "User not found"})
        }
        if(user.role === "admin"){
            // return: otherwise a second response would be sent below
            return res.status(400).json({"message": "This user already has admin privilege."})
        }
        user.role = "admin"
        await user.save()
        res.status(200).json({"message": "Admin added succesfully", "user": user})
    }catch(error){
        console.log(error)
        res.status(500).json({"message": "Error on adding admin."})
    }
}

const getRequests = async (req, res) => {
    try{
        const requests = await Request.find()
        return res.status(200).json({message: "Requests retrieved successfully.", requests: requests})
    }catch(error){
        console.log(`---Error--- ${error}`);
        res.status(500).json({message: "Error on retrieving requests"})
    }
};

const respondToRequest = async(req, res) => {
    const {adminResponse} = req.body;
    const requestId = req.params.id;
    try{
        const request = await Request.findById(requestId);
        if(!request){
            return res.status(404).json({message: "Request not found."})
        }
        // { new: true } returns the updated document instead of the old one
        const respondedRequest = await Request.findByIdAndUpdate(requestId, {$set: {response: adminResponse, status: 'in-progress'}}, {new: true})
        return res.status(200).json({message: "Responded to request successfully.", request: respondedRequest})
    }catch(error){  
        console.log(`---Error--- ${error}`);
        return res.status(500).json({message: "Error on responding to request."})        
    }
}

const removeAdmin = async(req, res) => {
    const id = req.params.id;

    try{
        // An admin cannot remove their own role (could leave the app without admins)
        if(id === req.user.id){
            return res.status(400).json({message: "You cannot remove your own admin role."})
        }
        const user = await User.findById(id)
        if(!user){
            return res.status(404).json({message: "User not found."})
        }
        if(user.role !== "admin"){
            return res.status(400).json({message: "User is not an admin"})
        }
        await User.findByIdAndUpdate(id, {$set: {role: "user"}})
        return res.status(200).json({message: "User role updated."})
    }catch(error){
        console.log(`---Error--- ${error}`)
        return res.status(500).json({message: "Error on removing admin."})
    }
}
module.exports = {getUsers, getUserById, addAdmin, removeAdmin,getRequests, respondToRequest}