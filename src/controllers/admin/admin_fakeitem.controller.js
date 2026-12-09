
import mongoose from "mongoose";
import FakeItem from "../../models/fakeItem.model.js";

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

// TEMPORARY: Postman testing (no authentication)

// AUTH (FOR FUTURE USE)
// const get_admin_id = (req) => req.user?.id || req.user?._id;

// GET ALL ITEMS (ALL STATUSES)
export const get_all_fakeitems = async (req, res) => {
  try {
    // AUTH: For future use
    // const admin_id = get_admin_id(req);

    const items = await FakeItem.find()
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

// GET SINGLE ITEM
export const get_single_fakeitem = async (req, res) => {
  try {
    const { id } = req.params;

    // AUTH: For future use
    // const admin_id = get_admin_id(req);

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    const item = await FakeItem.findById(id).populate(
      "user",
      "name email phone faculty avatar",
    );

    if (!item) {
      return send(res, 404, "Item not found");
    }

    return send(res, 200, "Item fetched successfully", {
      item: format_item(item),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};

// APPROVE OR REJECT ITEM
export const change_fakeitem_status = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    // AUTH: For future use
    // const admin_id = get_admin_id(req);

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid item id");
    }

    if (!["approved", "rejected"].includes(status)) {
      return send(res, 400, "Status must be approved or rejected");
    }

    const item = await FakeItem.findById(id);

    if (!item) {
      return send(res, 404, "Item not found");
    }

    item.status = status;
    await item.save();

    const updated_item = await FakeItem.findById(id).populate(
      "user",
      "name email phone faculty avatar",
    );

    return send(res, 200, "Item status updated successfully", {
      item: format_item(updated_item),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};
