const express = require("express")
const adminRoute = express.Router()
const {
    getUsers,
    getUserById,
    addAdmin,
    getRequests,
    respondToRequest
} = require("../Controllers/adminController")
const isAuth = require("../middleware/isAuth")
const isAutho = require("../middleware/isAutho")
adminRoute.get("/admin/users", isAuth, isAutho(["admin"]), getUsers);
adminRoute.get("/admin/users/:id", isAuth, isAutho(["admin"]), getUserById)
adminRoute.put("/admin/users/:id", isAuth, isAutho(["admin"]), addAdmin)
adminRoute.get("/admin/requests", isAuth, isAutho(["admin"]), getRequests)
adminRoute.put("/admin/requests/:id", isAuth, isAutho(["admin"]), respondToRequest)

module.exports = adminRoute