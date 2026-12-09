import cloudinary from "../config/cloudinary.js";

const uploadItemImage = async (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "items", resource_type: "image" },
      (err, data) => {
        if (err) return reject(err);
        resolve({ imgUrl: data.secure_url, img_id: data.public_id });
      },
    );

    stream.end(buffer);
  });
};
  
export default uploadItemImage;