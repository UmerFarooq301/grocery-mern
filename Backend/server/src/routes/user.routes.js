import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import { protect, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import {
  updateProfileSchema,
  changePasswordSchema,
  addAddressSchema,
  updateAddressSchema,
} from "../validators/user.validator.js";
import createUploader from "../utils/uploadImage.js";
import { CLOUDINARY_FOLDERS } from "../constants/index.js";

const router = Router();
const avatarUpload = createUploader(CLOUDINARY_FOLDERS.AVATARS, 1);

router.use(protect);

router.get("/profile", userController.getProfile);
router.patch("/profile", avatarUpload, validate(updateProfileSchema), userController.updateProfile);
router.patch("/change-password", validate(changePasswordSchema), userController.changePassword);

router.get("/addresses", userController.getAddresses);
router.post("/addresses", validate(addAddressSchema), userController.addAddress);
router.patch("/addresses/:addressId", validate(updateAddressSchema), userController.updateAddress);
router.delete("/addresses/:addressId", userController.deleteAddress);
router.patch("/addresses/:addressId/default", userController.setDefaultAddress);

router.use(authorize("admin"));

router.get("/", userController.getAllUsers);
router.patch("/:userId/toggle", userController.toggleUserStatus);

export default router;