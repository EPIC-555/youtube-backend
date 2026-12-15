import { asyncHandler } from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const registerUser = asyncHandler(async (req, res) => {
// 1. Get user details from request body
const { fullName, email, username, password } = req.body ?? {};

// 2. Validate that no fields are empty
if ([fullName, email, username, password].some((field) => !field?.trim())) {
    throw new ApiError(400, "All fields are required");
}

// 3. Check if user already exists (username or email)
const existedUser = await User.findOne({
    $or: [{ username: username.toLowerCase() }, { email }],
});

if (existedUser) {
    throw new ApiError(409, "User with this email or username already exists");
}

// 4. Retrieve local paths for uploaded files
const avatarLocalPath = req.files?.avatar?.[0]?.path;
const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

// 5. Ensure mandatory avatar file exists
if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar file is required");
}

// 6. Upload images to Cloudinary
const avatar = await uploadOnCloudinary(avatarLocalPath);
const coverImage = coverImageLocalPath
    ? await uploadOnCloudinary(coverImageLocalPath)
    : null;

// 7. Validate successful avatar upload
if (!avatar) {
    throw new ApiError(400, "Avatar upload failed, please try again");
}

// 8. Create user entry in the database
const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    password,
    username: username.toLowerCase(),
});

// 9. Fetch created user without sensitive fields (password, refreshToken)
const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
);

// 10. Check if user creation was successful
if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering the user");
}

// 11. Return success response
return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User registered successfully"));
});

export { registerUser };




