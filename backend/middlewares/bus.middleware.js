  const mongoose = require("mongoose");

  const validateBus = (req, res, next) => {
    const { busNumber, capacity, type, operatorCompany, companyId, features } =
      req.body;

    // التحقق من الحقول الأساسية
    if (!busNumber || typeof busNumber !== "string" || !busNumber.trim()) {
      return res
        .status(400)
        .json({
          message: "Bus number is required and must be a non-empty string.",
        });
    }

    if (!capacity || typeof capacity !== "number" || capacity <= 0) {
      return res
        .status(400)
        .json({ message: "Capacity is required and must be a positive number." });
    }

    const allowedTypes = ["Normal", "VIP", "Mini"];
    if (!type || !allowedTypes.includes(type)) {
      return res
        .status(400)
        .json({
          message: `Type is required and must be one of: ${allowedTypes.join(
            ", "
          )}`,
        });
    }

    if (!operatorCompany || !mongoose.Types.ObjectId.isValid(operatorCompany)) {
      return res
        .status(400)
        .json({ message: "Valid operatorCompany ID is required." });
    }

    if (!companyId || !mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: "Valid companyId is required." });
    }

    // التحقق من مصفوفة الميزات إن وجدت
    if (features && !Array.isArray(features)) {
      return res.status(400).json({ message: "Features must be an array." });
    }

    if (features) {
      for (const f of features) {
        if (typeof f.name !== "string" || typeof f.available !== "boolean") {
          return res
            .status(400)
            .json({
              message:
                "Each feature must have a name (string) and available (boolean).",
            });
        }
      }
    }

    // إذا مرت كل التحققات، نكمل للكنترولر
    next();
  };

  module.exports = validateBus;
