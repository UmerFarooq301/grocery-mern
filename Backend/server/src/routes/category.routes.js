// import { Router } from "express";
// import * as categoryController from "../controllers/category.controller.js";
// import { protect, authorize } from "../middleware/auth.js";
// import { validate } from "../middleware/validate.js";
// import { createCategorySchema, updateCategorySchema } from "../validators/category.validator.js";
// import createUploader from "../utils/uploadImage.js";
// import { CLOUDINARY_FOLDERS } from "../constants/index.js";

// const router = Router();
// const upload = createUploader(CLOUDINARY_FOLDERS.CATEGORIES, 1);

// router.get("/", categoryController.getCategories);
// router.get("/:slug", categoryController.getCategoryBySlug);

// router.use(protect, authorize("admin"));

// router.post("/", upload, validate(createCategorySchema), categoryController.createCategory);
// router.put("/:id", upload, validate(updateCategorySchema), categoryController.updateCategory);
// router.delete("/:id", categoryController.deleteCategory);
// router.patch("/:id/toggle", categoryController.toggleCategoryStatus);

// export default router;


import { Router } from "express";
import * as categoryController from "../controllers/category.controller.js";
import { protect, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createCategorySchema, updateCategorySchema } from "../validators/category.validator.js";
import createUploader from "../utils/uploadImage.js";
import { CLOUDINARY_FOLDERS } from "../constants/index.js";

const router = Router();
const upload = createUploader(CLOUDINARY_FOLDERS.CATEGORIES, 1);

router.get("/", categoryController.getCategories);
router.get("/:slug", categoryController.getCategoryBySlug);

router.use(protect, authorize("admin"));

router.get("/admin/all", protect, authorize("admin"), categoryController.getAllCategoriesAdmin);
router.post("/", upload, validate(createCategorySchema), categoryController.createCategory);
router.put("/:id", upload, validate(updateCategorySchema), categoryController.updateCategory);
router.delete("/:id", categoryController.deleteCategory);
router.patch("/:id/toggle", categoryController.toggleCategoryStatus);

export default router;