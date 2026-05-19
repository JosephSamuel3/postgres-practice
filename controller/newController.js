

const db = require("../db/queries");

async function getUsernames(req, res) {
  const searchTerm = req.query.search;
  const usernames = searchTerm 
    ? await db.searchUsernames(searchTerm)
    : await db.getAllUsernames();
  console.log("Usernames: ", usernames);
  res.send("Usernames: " + usernames.map(user => user.username).join(", "));
}

async function createUsernameGet(req, res) {
    res.render("form", {
        title: "Username form",
    });
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

async function deleteUsernamesGet(req, res) {
  await db.deleteUsernames();
  res.send("All usernames have been deleted.");
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  deleteUsernamesGet
};
