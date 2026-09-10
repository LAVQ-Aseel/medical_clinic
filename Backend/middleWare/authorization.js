const jwt = require("jsonwebtoken");

const authorization = (requirePermission) => {
  return (req, res, next) => {
    if (!req.token || !req.token.roleId) {
      return res.status(401).json({
        success: false,
        message: "unauthorized - no role found",
      });
    }

    const permissions = req.token.permissions || req.token.permission || [];

    if (Array.isArray(permissions) && permissions.includes(requirePermission)) {
      return next();
    }

    return res.status(403).json({ success: false, message: "unauthorized" });
  };
};

module.exports = authorization;
