const express = require("express");
const router = express.Router();

const {
  createCompanyController,
  getAllCompaniesController,
  getCompanyByIdController,
  updateCompanyByIdController,
  deleteCompanyByIdController,
} = require("../controllers/company.controller");

const validateCompany = require("../middlewares/company.middleware");
const validateObjectId = require("../middlewares/objectId.middleware");
const authenticateToken = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/role.middleware");

// إنشاء شركة جديدة - فقط للشركات أو وزارة النقل حسب حاجتك (مثلاً وزارة النقل)
router.post(
  "/",
  authenticateToken,
  authorizeRoles("TransportMinistry"),
  validateCompany,
  createCompanyController
);

// جلب كل الشركات - فقط لمستخدمين وزارة النقل (كمثال)
router.get(
  "/",
  authenticateToken,
  authorizeRoles("TransportMinistry"),
  getAllCompaniesController
);

// جلب شركة حسب المعرف - يمكن السماح للشركات أو الوزارة أو غيرهم حسب متطلباتك
router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany"),
  validateObjectId,
  getCompanyByIdController
);

// تحديث شركة - فقط الوزارة أو الشركة نفسها (حسب قواعد التفويض)
router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry", "TransportCompany"),
  validateObjectId,
  validateCompany,
  updateCompanyByIdController
);

// حذف شركة - فقط وزارة النقل (مثال)
router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("TransportMinistry"),
  validateObjectId,
  deleteCompanyByIdController
);

module.exports = router;
