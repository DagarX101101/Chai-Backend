import asyncHandler from "../utils/asynchandler.js";
import ApiError from "../utils/ApiError.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import { User } from "../models/user.model.js";
import ApiResponse from "../utils/ApiResponse.js";
const registerUser = asyncHandler(async (req, res) => {
  // res.status(200).json({ message: "ok" });
  // get user details from frontend
  // validation for not empty column which is neccesary
  // check if user already exists : username , email
  // check for images , check for avatar // image // aai h ki nahi
  // upload them to cloudinary , avatar
  // create user object - cretae entry in database
  // remove password and refresh token from response
  // check for user creation
  // return response

  // get user details from frontend

  const { fullname, email, username, password } = req.body;

  // validation for not empty column which is neccesary
  if (
    [fullname, email, username, password].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are neccesary");
  }

  // validation for not empty column which is neccesary
  const existeduser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existeduser) {
    throw new ApiError(409, "User with email or username already exists");
  }

  //check for images , check for avatar // ijmage // aai h ki nahi
  const avatarLocalPath = req.files?.avatar[0]?.path;
  // const coverimagelocalpath = req.files?.coverimage[0].path;
  // const coverImageLocalPath = req.files?.coverimage?.[0]?.path;
  if (!avatarLocalPath) {
    throw new ApiError(400, "Upload avatar file , mandatory");
  }
  let coverImageLocalPath;
  if (
    req.file &&
    Array.isArray(req.files.coverimage) &&
    req.files.coverimage.length > 0
  ) {
    coverImageLocalPath = req.files.coverimage[0].path;
  }
  // upload them to cloudinary , avatar
  const avatar = await uploadOnCloudinary(avatarLocalPath);
  const coverimage = coverImageLocalPath
    ? await uploadOnCloudinary(coverImageLocalPath)
    : null;

  console.log("Avatar upload result:", avatar);
  console.log("Avatar local path:", avatarLocalPath);

  if (!avatar) {
    throw new ApiError(400, "Avatar file is required");
  }
  //create user object
  const user = await User.create({
    fullname,
    avatar: avatar.url,
    username: username.toLowerCase(),
    coverimage: coverimage?.url || "",
    email,
    password,
  });

  //check for user creation
  const createduruser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  //check for use rcreted succesfully
  if (!createduruser) {
    throw new ApiError(500, "server error found");
  }

  // return the user if creted succesfully
  return res
    .status(201)
    .json(new ApiResponse(200, createduruser, "User cretaed Succesfully"));
});
const loginuser = asyncHandler(async (req, res) => {
  // take data of user from req.body;
});
const logoutuser = asyncHandler(async (req, res) => {});
export { registerUser, loginuser, logoutuser };
