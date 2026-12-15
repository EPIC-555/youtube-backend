import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
{
username: {
type: String,
required: true,
unique: true,
lowercase: true,
trim: true,
index: true,
},
email: {
type: String,
required: true,
unique: true,
lowercase: true,
trim: true,
},
fullName: {
type: String,
required: true,
trim: true,
index: true,
},
avatar: {
type: String, // cloudinary url
required: true,
},
coverImage: {
type: String, // cloudinary url
},
watchHistory: [
{
type: Schema.Types.ObjectId,
ref: "Video",
}, // Later, you can use Mongoose's populate() to retrieve the actual video documents instead of just their IDs.
],
password: {
type: String,
required: [true, "Password is required"],
},
refreshToken: {
type: String,
},
},
{
timestamps: true,
}
);

// Pre-save hook to encrypt password (Mongoose 9 passes no `next` to async hooks)
userSchema.pre("save", async function () {
if (!this.isModified("password")) return;

this.password = await bcrypt.hash(this.password, 10);
});

// Custom method to compare passwords
userSchema.methods.isPasswordCorrect = async function (password) {
return await bcrypt.compare(password, this.password);
};

// Method to generate access token
userSchema.methods.generateAccessToken = function () {
return jwt.sign( //jwt.sign(payload, secret, options);
{
_id: this._id,
email: this.email,
username: this.username,
fullName: this.fullName,
},
process.env.ACCESS_TOKEN_SECRET,
{
expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
}
);
};

// Method to generate refresh token
userSchema.methods.generateRefreshToken = function () {
return jwt.sign(
{
_id: this._id,
},
process.env.REFRESH_TOKEN_SECRET,
{
expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
}
);
};

export const User = mongoose.model("User", userSchema);

// User registration (conceptual flow)
// 1. Frontend sends username, email, password and avatar.
// 2. Multer receives the avatar and saves it temporarily.
// 3. Cloudinary uploads the avatar and returns its URL.
// 4. The controller creates a User document.
// 5. The pre-save hook hashes the password.
// 6. Mongoose saves the user in MongoDB.
// 7. ApiResponse sends the successful response.