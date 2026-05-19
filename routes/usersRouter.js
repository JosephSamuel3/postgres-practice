const { Router } = require("express");
const newController = require("../controller/newController");
const newRouter = Router();

newRouter.get("/", newController.getUsernames);
newRouter.get("/new", newController.createUsernameGet);
newRouter.post("/new", newController.createUsernamePost);
newRouter.get("/delete", newController.deleteUsernamesGet);

module.exports = newRouter;