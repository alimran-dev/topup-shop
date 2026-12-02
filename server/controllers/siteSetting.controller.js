const { dbCollections } = require("../config/db");

const siteSettingCollection = dbCollections.siteSettingCollection;

// Home "Last Orders" tile settings. Defaults keep the old behavior: price
// shown. The doc is created on first PATCH (upsert), so a fresh DB needs no
// seed step — readers fall back to the defaults below.
const DEFAULT_SETTINGS = {
  lastOrderShowPrice: true,
  // Whether the price is shown on the "Recently Sold" listing cards
  soldItemShowPrice: true,
  // YouTube tutorial shown on the public subscription catalog page
  subscriptionTutorialUrl: "",
  // YouTube tutorial shown on the user's My Subscription page
  mySubscriptionTutorialUrl: "",
};

// Merge stored values over the defaults so newly added settings always have a
// value even on an older doc created before the field existed.
const findSettings = async () => {
  const doc = await siteSettingCollection.findOne({ type: "settings" });
  return { type: "settings", ...DEFAULT_SETTINGS, ...(doc || {}) };
};

const getSiteSettings = async (req, res) => {
  try {
    res.send(await findSettings());
  } catch (err) {
    console.error("Error: ", err.message);
    res.status(500).send({ success: false, error: "Internal Server Error" });
  }
};

const updateSiteSettings = async (req, res) => {
  try {
    const {
      lastOrderShowPrice,
      soldItemShowPrice,
      subscriptionTutorialUrl,
      mySubscriptionTutorialUrl,
    } = req.body || {};
    const update = {};
    if (typeof lastOrderShowPrice === "boolean") {
      update.lastOrderShowPrice = lastOrderShowPrice;
    }
    if (typeof soldItemShowPrice === "boolean") {
      update.soldItemShowPrice = soldItemShowPrice;
    }
    // Tutorial URLs are free-form strings; an empty string clears the tutorial.
    if (typeof subscriptionTutorialUrl === "string") {
      update.subscriptionTutorialUrl = subscriptionTutorialUrl.trim();
    }
    if (typeof mySubscriptionTutorialUrl === "string") {
      update.mySubscriptionTutorialUrl = mySubscriptionTutorialUrl.trim();
    }
    if (!Object.keys(update).length) {
      return res
        .status(400)
        .send({ success: false, message: "No valid settings provided" });
    }
    const result = await siteSettingCollection.updateOne(
      { type: "settings" },
      { $set: update, $setOnInsert: { type: "settings" } },
      { upsert: true }
    );
    res.send(result);
  } catch (err) {
    console.error("Error: ", err.message);
    res.status(500).send({ success: false, error: "Internal Server Error" });
  }
};

module.exports = { getSiteSettings, updateSiteSettings };
