const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  getUser,
  updateUserData,
  deleteUserById,
  refreshAccessToken,
  logoutUser
} = require("../controllers/user.controller");

const validateRegisterData = require("../middlewares/validateRegisterData");
const validateLoginData = require("../middlewares/validateLoginData");
const validateUserUpdateData = require("../middlewares/validateUserUpdateData");
const validateObjectId = require("../middlewares/objectId.middleware");

const { authenticateToken } = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

// المسارات العامة
router.post("/register", validateRegisterData, registerUser);
router.post("/login", validateLoginData, loginUser);
router.post("/logout", logoutUser);
router.get("/refresh", refreshAccessToken);

// المسارات المحمية
router.get("/", authenticateToken, authorizeRoles("TransportMinistry"), getUsers);
router.get("/:id", authenticateToken, authorizeRoles("TransportMinistry", "TransportCompany", "Passenger"), validateObjectId, getUser);
router.put("/:id", authenticateToken, authorizeRoles("TransportMinistry", "TransportCompany", "Passenger"), validateObjectId, validateUserUpdateData, updateUserData);
router.delete("/:id", authenticateToken, authorizeRoles("TransportMinistry"), validateObjectId, deleteUserById);

module.exports = router;
