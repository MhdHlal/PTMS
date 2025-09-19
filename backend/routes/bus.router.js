const express = require("express");
const router = express.Router();

const {
  getBusById,
  getAllBuses,
  createNewBus,
  updateBusById,
  deleteBusById,
} = require("../controllers/bus.controller");

const validateBusData = require("../middlewares/bus.middleware");
const validateObjectId = require("../middlewares/objectId.middleware");
const authenticateToken = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

// جلب جميع الحافلات - فقط للمستخدمين الموثقين (مثلاً وزارة النقل وشركات النقل)
router.get(
  "/",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany"),
  getAllBuses
);

// إنشاء حافلة جديدة - فقط شركات النقل ووزارة النقل
router.post(
  "/",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany"),
  validateBusData,
  createNewBus
);

// تحديث حافلة - فقط شركات النقل ووزارة النقل
router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany"),
  validateObjectId,
  validateBusData,
  updateBusById
);

// جلب حافلة حسب المعرف - يمكن السماح لكل الأدوار المصرح بها أو حسب الحاجة
router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany", "Passenger"),
  validateObjectId,
  getBusById
);

// حذف حافلة - فقط وزارة النقل (مثال)
router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry"),
  validateObjectId,
  deleteBusById
);

module.exports = router;
