const cloudinary = require("cloudinary");
const multerStorage = require("multer-storage-cloudinary");

const CloudinaryStorage = multerStorage.CloudinaryStorage || multerStorage.default || multerStorage;

cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "Wandernest_DEV",
        allowedFormats: ["png", "jpg", "jpeg"],
    }
});


module.exports = {
    cloudinary,
    storage
}
