const errorHandler = (err, req, res, next) => {
  if (err.name === "MulterError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.message === "الملف لازم يكون صورة") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "البيانات دي موجودة قبل كده" });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: "بيانات غير صحيحة" });
  }

  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "حصل خطأ في السيرفر",
  });
};

export default errorHandler;
