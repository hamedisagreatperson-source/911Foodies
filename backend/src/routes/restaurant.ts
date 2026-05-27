import { Router, Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const restaurantRouter = Router();

restaurantRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const restaurants = await prisma.restaurant.findMany({
      where: { isActive: true },
      select: {
        id: true, name: true, nameAr: true, slug: true, description: true,
        logo: true, coverImage: true, phone: true, address: true,
        commune: true, wilaya: true, deliveryFee: true, estimatedDelivery: true,
        isAcceptingOrders: true, openingHours: true, latitude: true, longitude: true,
      },
    });
    res.json(restaurants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

restaurantRouter.get('/:slug', async (req: Request, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { slug: req.params.slug },
      include: {
        categories: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            items: {
              where: { isAvailable: true },
              orderBy: { sortOrder: 'asc' },
            },
          },
        },
      },
    });
    if (!restaurant) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }
    res.json(restaurant);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

restaurantRouter.get('/:id/menu', async (req: Request, res: Response) => {
  try {
    const categories = await prisma.menuCategory.findMany({
      where: { restaurantId: req.params.id, isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        items: {
          where: { isAvailable: true },
          orderBy: { sortOrder: 'asc' },
          include: { customizations: { include: { options: true } } },
        },
      },
    });
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
