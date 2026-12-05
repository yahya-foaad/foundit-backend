import multer from "multer";

const storage = multer.memoryStorage();

const needed_img = (req, res, next) => {
  const allowed_files = ["image/jpeg", "image/png"];
  if (allowed_files.includes(req.file.mimetype)) {
    return next(null, true);
  }
  return next(
    new Error("Invalid file type. Only JPEG and PNG files are allowed."),
  );
};

const Upload = multer({
  storage,
  needed_img,
  limits: { fileSize: 2 * 1024 * 1024 },
});

export default Upload;
