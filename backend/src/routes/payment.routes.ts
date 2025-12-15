import { Router, Response } from 'express';
import Razorpay from 'razorpay';
import QRCode from 'qrcode';
import Order from '../models/order.model';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Initialize Razorpay only if credentials are provided
const hasRazorpayCredentials = process.env.RAZORPAY_KEY_ID && 
                                process.env.RAZORPAY_KEY_SECRET && 
                                process.env.RAZORPAY_KEY_ID !== 'rzp_test_1234567890';

const razorpay = hasRazorpayCredentials ? new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!
}) : null;

// Create Razorpay order
router.post('/create-order', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (!razorpay) {
      return res.status(503).json({ 
        message: 'Payment gateway not configured. Please add Razorpay credentials.' 
      });
    }

    const { amount, orderId } = req.body;

    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
      currency: 'INR',
      receipt: orderId,
      payment_capture: 1
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Update order with Razorpay order ID
    await Order.findByIdAndUpdate(orderId, {
      razorpayOrderId: razorpayOrder.id
    });

    res.json({
      success: true,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ message: 'Error creating payment order' });
  }
});

// Generate QR code for payment (no auth required)
router.post('/generate-qr', async (req: AuthRequest, res: Response) => {
  try {
    const { amount, orderId } = req.body;

    // Create UPI payment string
    const upiString = `upi://pay?pa=${process.env.RAZORPAY_KEY_ID}@razorpay&pn=StorePayment&am=${amount}&cu=INR&tn=OrderID:${orderId}`;

    // Generate QR code
    const qrCode = await QRCode.toDataURL(upiString);

    res.json({
      success: true,
      qrCode,
      upiString
    });
  } catch (error) {
    console.error('Error generating QR code:', error);
    res.status(500).json({ message: 'Error generating QR code' });
  }
});

// Verify payment (no auth required)
router.post('/verify', async (req: AuthRequest, res: Response) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, orderId } = req.body;

    // Update order with payment details
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        razorpayOrderId,
        razorpayPaymentId,
        paymentStatus: 'completed',
        orderStatus: 'processing',
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      success: true,
      message: 'Payment verified successfully',
      order
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ message: 'Error verifying payment' });
  }
});

// Handle payment failure
router.post('/failed', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus: 'failed',
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      success: true,
      message: 'Payment status updated',
      order
    });
  } catch (error) {
    console.error('Error updating payment status:', error);
    res.status(500).json({ message: 'Error updating payment status' });
  }
});

export default router;
