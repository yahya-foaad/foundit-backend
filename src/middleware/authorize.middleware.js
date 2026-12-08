const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "مش مسموح لك بالدخول هنا" });
    }
    next();
  };

export default authorize;
