import cloudinary from "../config/cloudinary.js";

const uploadAvatar = async (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "avatars", resource_type: "image" },
      (err, data) => {
        if (err) return reject(err);
        resolve({ url: data.secure_url, img_id: data.public_id });
      },
    );

    stream.end(buffer);
  });
};

export default uploadAvatar;
