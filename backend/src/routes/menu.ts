import { Router, Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const menuRouter = Router();

menuRouter.get('/items', async (req: Request, res: Response) => {
  try {
    const { category, featured, search, sort } = req.query;

    const where: Record<string, unknown> = { isAvailable: true };
    if (category) where.categoryId = category as string;
    if (featured === 'true') where.isFeatured = true;
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { nameAr: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { tags: { has: search as string } },
      ];
    }

    let orderBy: Record<string, string> = { sortOrder: 'asc' };
    if (sort === 'popular') orderBy = { totalOrders: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    if (sort === 'price_desc') orderBy = { price: 'desc' };
    if (sort === 'newest') orderBy = { createdAt: 'desc' };
    if (sort === 'rating') orderBy = { rating: 'desc' };

    const items = await prisma.menuItem.findMany({
      where: where as any,
      orderBy,
      include: {
        category: { select: { id: true, name: true, nameAr: true } },
        customizations: { include: { options: true } },
      },
    });

    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

menuRouter.get('/items/:id', async (req: Request, res: Response) => {
  try {
    const item = await prisma.menuItem.findUnique({
      where: { id: req.params.id },
      include: {
        category: true,
        customizations: { include: { options: true } },
      },
    });
    if (!item) {
      res.status(404).json({ error: 'Menu item not found' });
      return;
    }
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

menuRouter.get('/categories', async (_req: Request, res: Response) => {
  try {
    const categories = await prisma.menuCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: { select: { items: true } },
      },
    });
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
