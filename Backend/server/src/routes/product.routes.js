import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
import { protect, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createProductSchema, updateProductSchema, reviewSchema } from "../validators/product.validator.js";
import createUploader from "../utils/uploadImage.js";
import { CLOUDINARY_FOLDERS } from "../constants/index.js";

const router = Router();
const upload = createUploader(CLOUDINARY_FOLDERS.PRODUCTS, 5);

router.get("/", productController.getProducts);
router.get("/featured", productController.getFeaturedProducts);
router.get("/:slug", productController.getProductBySlug);
router.get("/:id/related", productController.getRelatedProducts);

router.post("/:id/reviews", protect, validate(reviewSchema), productController.addReview);

router.use(protect, authorize("admin"));

router.post("/", upload, validate(createProductSchema), productController.createProduct);
router.put("/:id", upload, validate(updateProductSchema), productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

export default router;