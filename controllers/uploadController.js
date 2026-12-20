import { Readable } from 'node:stream';
import cloudinary from '../config/cloudinary.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

export const uploadProfilePicture = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image file');
  }

  const uploadResult = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'personal-finance/profile-pictures', resource_type: 'image' },
      (error, result) => error ? reject(error) : resolve(result)
    );
    Readable.from(req.file.buffer).pipe(stream);
  });

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { profilePicture: uploadResult.secure_url },
    { new: true }
  );

  res.json({
    success: true,
    message: 'Profile picture uploaded successfully',
    profilePicture: user.profilePicture
  });
});
