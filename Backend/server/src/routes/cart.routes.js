import { Router } from "express";
import * as cartController from "../controllers/cart.controller.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { addToCartSchema, updateCartItemSchema } from "../validators/cart.validator.js";

const router = Router();

router.use(protect);

router.get("/", cartController.getCart);
router.post("/", validate(addToCartSchema), cartController.addToCart);
router.patch("/:itemId", validate(updateCartItemSchema), cartController.updateCartItem);
router.delete("/clear", cartController.clearCart);
router.delete("/:itemId", cartController.removeFromCart);

export default router;