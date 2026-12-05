const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({ message: "البيانات دي موجودة قبل كده" });
  }

  res.status(err.status || 500).json({
    message: err.message || "حصل خطأ في السيرفر",
  });
};

export default errorHandler;
