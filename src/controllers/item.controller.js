import mongoose from "mongoose";
import Item from "../models/Item.js";

const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });

const pickItemFields = (body) => {
  const fields = {};
  ["name", "image", "images", "location", "place", "date"].forEach((key) => {
    if (body[key] !== undefined) fields[key] = body[key];
  });
  return fields;
};

export const getItems = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status === "all" ? {} : { status: status || "approved" };

    const items = await Item.find(filter).sort({ createdAt: -1 });

    return send(res, 200, "Items fetched successfully", items);
  } catch (err) {
    console.error("getItems error:", err);
    return send(res, 500, "Something went wrong");
  }
};

export const getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    const item = await Item.findById(id);
    if (!item) return send(res, 404, "Item not found");

    return send(res, 200, "Item fetched successfully", item);
  } catch (err) {
    console.error("getItemById error:", err);
    return send(res, 500, "Something went wrong");
  }
};

export const createItem = async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name || !name.trim()) return send(res, 400, "Name is required");
    if (!location || !location.trim()) {
      return send(res, 400, "Location is required");
    }

    const item = await Item.create({
      ...pickItemFields(req.body),
      status: "review",
    });

    return send(res, 201, "Item created successfully", item);
  } catch (err) {
    if (err.name === "ValidationError") return send(res, 400, err.message);
    console.error("createItem error:", err);
    return send(res, 500, "Something went wrong");
  }
};

export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    const updates = pickItemFields(req.body);

    if (req.body.status !== undefined) updates.status = req.body.status;

    const item = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!item) return send(res, 404, "Item not found");

    return send(res, 200, "Item updated successfully", item);
  } catch (err) {
    if (err.name === "ValidationError") return send(res, 400, err.message);
    console.error("updateItem error:", err);
    return send(res, 500, "Something went wrong");
  }
};

export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    const item = await Item.findByIdAndDelete(id);
    if (!item) return send(res, 404, "Item not found");

    return send(res, 200, "Item deleted successfully", { id: item._id });
  } catch (err) {
    console.error("deleteItem error:", err);
    return send(res, 500, "Something went wrong");
  }
};
