/**
 * Authentication Middleware
 * Validates session-based authentication for protected routes
 */

const authMiddleware = (req, res, next) => {
  // Check if user session exists
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Please login to access this resource.'
    });
  }

  // Attach user info to request for downstream use
  req.user = req.session.user;
  next();
};

/**
 * Role-based access middleware
 * @param  {...string} roles - Allowed roles
 */
const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!req.session.user || !roles.includes(req.session.user.Role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You do not have permission to perform this action.'
      });
    }
    next();
  };
};

module.exports = { authMiddleware, roleMiddleware };
