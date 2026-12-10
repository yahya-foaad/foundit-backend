import mongoose from "mongoose";
import FakeItem from "../../models/fakeItem.model.js";
import uploadItemImage from "../../services/item_upload.js";
import cloudinary from "../../config/cloudinary.js";
import User from "../../models/user.model.js";
const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });


const format_item = (item) => ({
  id: item._id,
  name: item.name,
  image: item.image,
  location: item.location,
  place: item.place,
  date: item.date,
  status: item.status,
  user: item.user,
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
});

// DELETE IMAGES FROM CLOUDINARY
const delete_uploaded_images = async (images = []) => {
  const results = await Promise.allSettled(
    images
      .filter((image) => image?.img_id)
      .map((image) => cloudinary.uploader.destroy(image.img_id)),
  );

  results.forEach((result) => {
    if (result.status === "rejected") {
      console.error("Cloudinary deletion error:", result.reason);
    }
  });
};

// UPLOAD IMAGES TO CLOUDINARY
const upload_images = async (files = []) => {
  const uploaded_images = [];

  try {
    for (const file of files) {
      const image = await uploadItemImage(file.buffer);
      uploaded_images.push(image);
    }

    return uploaded_images;
  } catch (err) {
    await delete_uploaded_images(uploaded_images);
    throw err;
  }
};

// GET ALL APPROVED ITEMS (MAIN TAB)
export const get_all_fakeitems = async (req, res) => {
  try {
    const items = await FakeItem.find({ status: "approved" })
      .populate("user", "name email phone faculty avatar")
      .sort({ createdAt: -1 });

    return send(res, 200, "Items fetched successfully", {
      count: items.length,
      items: items.map(format_item),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};

// GET LOGGED-IN USER'S ITEMS (ALL STATUSES)
export const get_my_fakeitems = async (req, res) => {
  try {
    const user_id = req.user._id;

    if (!mongoose.isValidObjectId(user_id)) {
      return send(res, 400, "Invalid user id");
    }

    const items = await FakeItem.find({ user: user_id })
      .populate("user", "name email phone faculty avatar")
      .sort({ createdAt: -1 });

    return send(res, 200, "Your items fetched successfully", {
      count: items.length,
      items: items.map(format_item),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};

// GET SINGLE ITEM
export const get_single_fakeitem = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user._id;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item ID");
    }

    const item = await FakeItem.findById(id).populate(
      "user",
      "name email phone faculty avatar",
    );

    if (!item) {
      return send(res, 404, "Item not found");
    }

    // Check whether the user is allowed to view this item
    if (item.status !== "approved") {
      if (String(item.user?._id || item.user) !== String(user_id)) {
        return send(res, 403, "You are not allowed to view this item");
      }
    }

    return send(res, 200, "Item fetched successfully", {
      item: format_item(item),
    });
  } catch (error) {
    console.error("Get single fake item error:", error);
    return send(res, 500, "Failed to fetch item");
  }
};

// CREATE ITEM
export const create_fakeitem = async (req, res) => {
  let uploaded_images = [];

  try {
    const { name, location, place, date } = req.body ?? {};

    const user_id = req.user._id;
const user = req.user;

    if (user.status === "inactive") {
      return send(res, 403, "Your account is inactive. You cannot post items.");
    }
    if (!name?.trim() || !location?.trim()) {
      return send(res, 400, "Name and location are required");
    }

    uploaded_images = await upload_images(req.files || []);

    const item = await FakeItem.create({
      name: name.trim(),
      location: location.trim(),
      place: place?.trim() || "",
      date: date || Date.now(),
      image: uploaded_images,
      user: user_id,
      status: "review",
    });

    const populated_item = await FakeItem.findById(item._id).populate(
      "user",
      "name email phone faculty avatar",
    );

    return send(res, 201, "Item created successfully", {
      item: format_item(populated_item),
    });
  } catch (err) {
    await delete_uploaded_images(uploaded_images);
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};

// UPDATE ITEM

// UPDATE ITEM

export const update_fakeitem = async (req, res) => {
  let uploaded_images = [];

  try {
    const { id } = req.params;
    const user_id = req.user._id;
    const user = req.user;

    // Validate item ID
    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item ID");
    }

    if (user.status === "inactive") {
      return send(
        res,
        403,
        "Your account is inactive. You cannot update items.",
      );
    }

    // Find the item
    const item = await FakeItem.findById(id);

    if (!item) {
      return send(res, 404, "Item not found");
    }

    // Check ownership
    if (String(item.user) !== String(user_id)) {
      return send(res, 403, "You are not allowed to update this item");
    }

    // Parse deletedImages sent through FormData
    let deleted_image_ids = [];

    if (req.body.deletedImages !== undefined) {
      try {
        deleted_image_ids = Array.isArray(req.body.deletedImages)
          ? req.body.deletedImages
          : JSON.parse(req.body.deletedImages || "[]");
      } catch {
        return send(res, 400, "Invalid deletedImages format");
      }

      if (
        !Array.isArray(deleted_image_ids) ||
        !deleted_image_ids.every(
          (image_id) => typeof image_id === "string" && image_id.trim(),
        )
      ) {
        return send(res, 400, "deletedImages must be an array of image IDs");
      }
    }

    // Check that requested images belong to this item
    const deleted_ids = new Set(
      deleted_image_ids.map((image_id) => image_id.trim()),
    );

    const existing_ids = new Set(
      item.image.map((image) => image.img_id),
    );

    const invalid_ids = [...deleted_ids].filter(
      (image_id) => !existing_ids.has(image_id),
    );

    if (invalid_ids.length > 0) {
      return send(res, 400, "One or more images do not belong to this item");
    }

    // Keep images that will be deleted from Cloudinary
    const images_to_delete = item.image.filter((image) =>
      deleted_ids.has(image.img_id),
    );

    // Update text fields only when provided
    if (req.body.name !== undefined) {
      if (!req.body.name.trim()) {
        return send(res, 400, "Item name cannot be empty");
      }

      item.name = req.body.name.trim();
    }

    if (req.body.location !== undefined) {
      if (!req.body.location.trim()) {
        return send(res, 400, "Item location cannot be empty");
      }

      item.location = req.body.location.trim();
    }

    if (req.body.place !== undefined) {
      item.place = req.body.place.trim();
    }

    if (req.body.date !== undefined) {
      const newDate = new Date(req.body.date);

      if (isNaN(newDate.getTime())) {
        return send(res, 400, "Invalid date");
      }

      item.date = newDate;
    }

    // Remove selected images from MongoDB array
    item.image = item.image.filter(
      (image) => !deleted_ids.has(image.img_id),
    );

    // Upload and append new images
    if (req.files && req.files.length > 0) {
      uploaded_images = await upload_images(req.files);
      item.image.push(...uploaded_images);
    }

    // Updated items must be reviewed again
    item.status = "review";

    // Save changes before deleting old Cloudinary images
    await item.save();

    // New images are saved successfully
    uploaded_images = [];

    // Delete removed images from Cloudinary
    for (const image of images_to_delete) {
      try {
        await cloudinary.uploader.destroy(image.img_id);
      } catch (error) {
        console.error("Failed to delete old item image:", error);
      }
    }

    await item.populate("user", "name email phone faculty avatar");

    return send(res, 200, "Item updated successfully", {
      item: format_item(item),
    });
  } catch (error) {
    // Clean up newly uploaded images if the update fails
    for (const image of uploaded_images) {
      try {
        await cloudinary.uploader.destroy(image.img_id);
      } catch (delete_error) {
        console.error("Failed to clean up uploaded image:", delete_error);
      }
    }

    console.error("Update fake item error:", error);

    return send(res, 500, "Failed to update item");
  }
};


// DELETE ITEM
export const delete_fakeitem = async (req, res) => {
  try {
    const { id } = req.params;

    // TEMPORARY POSTMAN PARAM
const user_id = req.user._id;
    // AUTH (FOR FUTURE USE)
    // const user_id = req.user?.id || req.user?._id;

    if (!mongoose.isValidObjectId(user_id)) {
      return send(res, 400, "Invalid user id");
    }

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    const item = await FakeItem.findById(id);

    if (!item) {
      return send(res, 404, "Item not found");
    }

    if (String(item.user) !== String(user_id)) {
      return send(res, 403, "You are not allowed to delete this item");
    }

    await FakeItem.findByIdAndDelete(id);
    await delete_uploaded_images(item.image);

    return send(res, 200, "Item deleted successfully", {
      id: item._id,
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};
