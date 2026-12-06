import multer from "multer";

const storage = multer.memoryStorage();

const needed_img = (req, file, next) => {
  const allowed_files = ["image/jpeg", "image/png"];
  if (allowed_files.includes(file.mimetype)) {
    return next(null, true);
  }
  return next(
    new Error("Invalid file type. Only JPEG and PNG files are allowed."),
  );
};

const Upload = multer({
  storage,
  fileFilter: needed_img,
  limits: { fileSize: 2 * 1024 * 1024 },
});

export default Upload;
