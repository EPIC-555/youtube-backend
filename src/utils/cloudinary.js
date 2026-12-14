import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (localFilePath) => {
try {
if (!localFilePath) return null;
// Upload the file on Cloudinary
const response = await cloudinary.uploader.upload(localFilePath, {
resource_type: "auto"
});
// File has been uploaded successfully
console.log("File is uploaded on Cloudinary ", response.secure_url);
fs.unlinkSync(localFilePath); // remove the locally saved temporary file
return response;
} catch (error) {
    console.error("Cloudinary upload failed:", error);

    if (localFilePath && fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
    }

    return null;
}
};

export { uploadOnCloudinary };

// {
//     public_id: "profile/abc123",
//     secure_url: "https://res.cloudinary.com/.../profile.jpg",
//     url: "http://res.cloudinary.com/.../profile.jpg",
//     format: "jpg"
// }


// You can use response.secure_url to store the HTTPS URL in MongoDB.

// unlinkSync() deletes a file from your local filesystem.

// Why delete it?

// Think about the complete process:
// 1. User uploads an image.
// 2. Multer saves it in public/temp.
// 3. Cloudinary uploads it successfully.
// 4. You no longer need the local copy.