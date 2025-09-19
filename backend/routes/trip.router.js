const express = require('express');
const router = express.Router();

const validateObjectId = require('../middlewares/objectId.middleware');
const { validateTripData } = require('../middlewares/trip.middleware');
const validateTripLogic = require('../middlewares/trip.validation');

const {
  createTripController,
  getAllTripsController,
  getTripByIdController,
  updateTripController,
  deleteTripController,
} = require('../controllers/trip.controller');

const authenticateToken = require('../middlewares/auth.middleware');
const authorizeRoles = require('../middlewares/role.middleware');

// إنشاء رحلة جديدة - فقط لشركات النقل ووزارة النقل
router.post(
  '/',
  authenticateToken,
  authorizeRoles('TransportCompany', 'TransportMinistry'),
  validateTripData,
  validateTripLogic,
  createTripController
);

// جلب جميع الرحلات - يمكن السماح لجميع الأدوار الموثقة أو حسب السياسة
router.get(
  '/',
  authenticateToken,
  authorizeRoles('TransportMinistry', 'TransportCompany', 'Passenger'),
  getAllTripsController
);

// جلب رحلة حسب المعرف - حماية مع تحقق معرف صالح
router.get(
  '/:id',
  authenticateToken,
  authorizeRoles('TransportMinistry', 'TransportCompany', 'Passenger'),
  validateObjectId,
  getTripByIdController
);

// تحديث رحلة - فقط شركات النقل ووزارة النقل
router.put(
  '/:id',
  authenticateToken,
  authorizeRoles('TransportCompany', 'TransportMinistry'),
  validateObjectId,
  validateTripData,
  validateTripLogic,
  updateTripController
);

// حذف رحلة - فقط وزارة النقل (مثال)
router.delete(
  '/:id',
  authenticateToken,
  authorizeRoles('TransportMinistry'),
  validateObjectId,
  deleteTripController
);

module.exports = router;
