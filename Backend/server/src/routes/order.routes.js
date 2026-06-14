// import { Router } from "express";
// import * as orderController from "../controllers/order.controller.js";
// import { protect, authorize } from "../middleware/auth.js";
// import { validate } from "../middleware/validate.js";
// import { placeOrderSchema, updateOrderStatusSchema } from "../validators/order.validator.js";

// const router = Router();

// router.use(protect);

// router.post("/", validate(placeOrderSchema), orderController.placeOrder);
// router.get("/my", orderController.getMyOrders);
// router.get("/my/:id", orderController.getMyOrderById);
// router.patch("/my/:id/cancel", orderController.cancelOrder);

// router.use(authorize("admin"));

// router.get("/", orderController.getAllOrders);
// router.get("/stats", orderController.getOrderStats);
// router.get("/:id", orderController.getOrderById);
// router.patch("/:id/status", validate(updateOrderStatusSchema), orderController.updateOrderStatus);

// export default router;


import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { protect, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { placeOrderSchema, updateOrderStatusSchema } from "../validators/order.validator.js";
import multer from "multer";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.use(protect);

router.post("/", validate(placeOrderSchema), orderController.placeOrder);
router.get("/my", orderController.getMyOrders);
router.get("/my/:id", orderController.getMyOrderById);
router.patch("/my/:id/cancel", orderController.cancelOrder);
router.post("/my/:id/screenshot", upload.single("screenshot"), orderController.uploadPaymentScreenshot);

router.use(authorize("admin"));

router.get("/", orderController.getAllOrders);
router.get("/stats", orderController.getOrderStats);
router.get("/:id", orderController.getOrderById);
router.patch("/:id/status", validate(updateOrderStatusSchema), orderController.updateOrderStatus);
router.patch("/:id/verify-payment", orderController.verifyPayment);

export default router;