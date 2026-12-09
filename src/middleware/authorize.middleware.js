const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 403,
        message: "مش مسموح لك بالدخول هنا",
        data: null,
      });
    }
    next();
  };

export default authorize;
