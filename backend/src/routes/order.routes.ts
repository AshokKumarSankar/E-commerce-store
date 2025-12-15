import { Router, Response } from 'express';
import Order from '../models/order.model';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Create order (guest checkout supported)
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { items, totalAmount, paymentMethod, shippingAddress, customerName, customerPhone, customerEmail } = req.body;

    const order = new Order({
      user: req.userId || null,
      customerName,
      customerPhone,
      customerEmail,
      items,
      totalAmount,
      paymentMethod,
      shippingAddress
    });

    await order.save();
    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Error creating order' });
  }
});

// Get user orders
router.get('/my-orders', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .populate('items.product');
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

// Get order by ID
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user (only for authenticated users)
    if (order.user && order.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Error fetching order' });
  }
});

// Update order status
router.put('/:id/status', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { orderStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, updatedAt: Date.now() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ message: 'Error updating order status' });
  }
});

export default router;
