import { Router, Response } from 'express';
import { prisma } from '../utils/prisma';
import { authenticate, AuthRequest } from '../middleware/auth';

export const cartRouter = Router();

cartRouter.get('/', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: { userId: req.user!.userId },
      include: {
        items: {
          include: { menuItem: { select: { id: true, name: true, nameAr: true, price: true, images: true } } },
        },
      },
    });
    res.json(cart || { items: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

cartRouter.post('/items', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const { menuItemId, quantity, customizations, notes } = req.body;
    let cart = await prisma.cart.findUnique({ where: { userId: req.user!.userId } });

    if (!cart) {
      const menuItem = await prisma.menuItem.findUnique({ where: { id: menuItemId } });
      if (!menuItem) { res.status(404).json({ error: 'Menu item not found' }); return; }
      cart = await prisma.cart.create({
        data: { userId: req.user!.userId, restaurantId: menuItem.restaurantId },
      });
    }

    const cartItem = await prisma.cartItem.create({
      data: { cartId: cart.id, menuItemId, quantity: quantity || 1, customizations, notes },
      include: { menuItem: { select: { id: true, name: true, nameAr: true, price: true, images: true } } },
    });

    res.status(201).json(cartItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

cartRouter.patch('/items/:id', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const { quantity } = req.body;
    const cartItem = await prisma.cartItem.update({
      where: { id: req.params.id },
      data: { quantity },
      include: { menuItem: { select: { id: true, name: true, nameAr: true, price: true, images: true } } },
    });
    res.json(cartItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

cartRouter.delete('/items/:id', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.cartItem.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

cartRouter.delete('/', authenticate as any, async (req: AuthRequest, res: Response) => {
  try {
    const cart = await prisma.cart.findUnique({ where: { userId: req.user!.userId } });
    if (cart) {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
