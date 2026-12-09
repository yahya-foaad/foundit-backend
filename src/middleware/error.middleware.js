const errorHandler = (err, req, res, next) => {
  if (err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE" ? "حجم الصورة كبير" : "مشكلة في رفع الملف";
    return res.status(400).json({ message });
  }
  if (err.message === "الملف لازم يكون صورة") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0];
    const message =
      field === "phone"
        ? "رقم الهاتف ده مستخدم قبل كده"
        : "الإيميل ده مستخدم قبل كده";
    return res.status(409).json({ message });
  }
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)[0]?.message || "بيانات غير صحيحة";
    return res.status(400).json({ message });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "البيانات المبعوتة غير صالحة" });
  }

  console.error(err);

  const status = err.status || 500;
  res.status(status).json({
    message:
      status === 500 && process.env.NODE_ENV === "production"
        ? "حصل خطأ في السيرفر"
        : err.message || "حصل خطأ في السيرفر",
  });
};

export default errorHandler;
