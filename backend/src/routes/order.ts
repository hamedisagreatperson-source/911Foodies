import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../utils/prisma';
import { authenticate, AuthRequest } from '../middleware/auth';

export const orderRouter = Router();

const createOrderSchema = z.object({
  restaurantId: z.string(),
  type: z.enum(['DELIVERY', 'DINE_IN', 'TAKEAWAY']),
  paymentMethod: z.enum(['CASH_ON_DELIVERY', 'CASH_AT_COUNTER', 'CIB_CARD', 'DAHABIA', 'EDAHABIA', 'TRANSFER']),
  items: z.array(z.object({
    menuItemId: z.string(),
    quantity: z.number().min(1),
    customizations: z.any().optional(),
    notes: z.string().optional(),
  })),
  deliveryAddress: z.any().optional(),
  deliveryNotes: z.string().optional(),
  tableId: z.string().optional(),
  guestCount: z.number().optional(),
  promoCode: z.string().optional(),
  scheduledFor: z.string().optional(),
});

orderRouter.post('/', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const data = createOrderSchema.parse(req.body);

    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: data.items.map(i => i.menuItemId) } },
    });

    let subtotal = 0;
    const orderItems = data.items.map(item => {
      const mi = menuItems.find(m => m.id === item.menuItemId);
      if (!mi) throw new Error(`Item ${item.menuItemId} not found`);
      const totalPrice = mi.price * item.quantity;
      subtotal += totalPrice;
      return {
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        unitPrice: mi.price,
        totalPrice,
        customizations: item.customizations,
        notes: item.notes,
      };
    });

    const restaurant = await prisma.restaurant.findUnique({ where: { id: data.restaurantId } });
    const deliveryFee = data.type === 'DELIVERY' ? (restaurant?.deliveryFee || 200) : 0;
    const total = subtotal + deliveryFee;

    const orderNumber = `911-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        restaurantId: data.restaurantId,
        customerId: req.user!.userId,
        type: data.type,
        paymentMethod: data.paymentMethod,
        subtotal,
        deliveryFee,
        total,
        deliveryAddress: data.deliveryAddress,
        deliveryNotes: data.deliveryNotes,
        tableId: data.tableId,
        guestCount: data.guestCount,
        promoCode: data.promoCode,
        isScheduled: !!data.scheduledFor,
        scheduledFor: data.scheduledFor ? new Date(data.scheduledFor) : undefined,
        items: { create: orderItems },
        statusHistory: { create: { status: 'PENDING', changedBy: req.user!.userId } },
      },
      include: { items: { include: { menuItem: { select: { name: true, nameAr: true } } } } },
    });

    // Clear user's cart after order
    const cart = await prisma.cart.findUnique({ where: { userId: req.user!.userId } });
    if (cart) {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }

    res.status(201).json(order);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.errors });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

orderRouter.get('/', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const where: Record<string, unknown> = {};
    if (req.user!.role === 'CUSTOMER') {
      where.customerId = req.user!.userId;
    }
    if (req.query.status) {
      where.status = req.query.status;
    }

    const orders = await prisma.order.findMany({
      where: where as any,
      orderBy: { createdAt: 'desc' },
      include: {
        items: { include: { menuItem: { select: { name: true, nameAr: true, images: true } } } },
      },
    });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

orderRouter.get('/:id', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        items: { include: { menuItem: true } },
        statusHistory: { orderBy: { changedAt: 'asc' } },
      },
    });
    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
