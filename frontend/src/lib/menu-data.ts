import { MenuCategory, MenuItem } from '@/types/menu';

let itemId = 0;
const id = () => `item-${++itemId}`;
let catId = 0;
const cid = () => `cat-${++catId}`;

const PIZZA_NEAPOLITAN_ID = cid();
const PIZZA_SPECIALTY_ID = cid();
const PIZZA_PEPPERONI_ID = cid();
const TACOS_ID = cid();
const BURRITO_ID = cid();
const BURGERS_ID = cid();
const AMERICAN_BURGERS_ID = cid();
const PASTA_ID = cid();
const SALADS_ID = cid();
const HEAVEN_FRIES_ID = cid();
const POUTINE_ID = cid();
const SIDES_ID = cid();
const FAJITAS_ID = cid();

function item(
  categoryId: string,
  name: string,
  nameAr: string,
  price: number,
  description: string,
  opts: Partial<MenuItem> = {}
): MenuItem {
  return {
    id: id(),
    categoryId,
    name,
    nameAr,
    description,
    price,
    images: [],
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    isSpicy: false,
    isVegetarian: false,
    isHalal: true,
    tags: [],
    rating: 4.5 + Math.random() * 0.5,
    ratingCount: Math.floor(Math.random() * 100) + 10,
    ...opts,
  };
}

export const menuItems: MenuItem[] = [
  // ─── NEAPOLITAN PIZZA ───
  item(PIZZA_NEAPOLITAN_ID, 'Marinara', 'مارينارا', 350, 'Tomato sauce, basil, olive', { isVegetarian: true }),
  item(PIZZA_NEAPOLITAN_ID, 'Margarita', 'مارغاريتا', 400, 'Tomato sauce, mozzarella, basil', { isVegetarian: true, isFeatured: true }),
  item(PIZZA_NEAPOLITAN_ID, 'Napolitana', 'نابوليتانا', 650, 'Tomato sauce, mozzarella, anchovies, capers, olive'),
  item(PIZZA_NEAPOLITAN_ID, 'Pepperoni', 'بيبروني', 800, 'Tomato sauce, mozzarella, basil, pepperoni slice', { isFeatured: true, isSpicy: true }),
  item(PIZZA_NEAPOLITAN_ID, 'Mushrooms', 'فطر', 700, 'Tomato sauce, mozzarella, basil, fresh mushrooms', { isVegetarian: true }),
  item(PIZZA_NEAPOLITAN_ID, 'Vegetables', 'خضار', 600, 'Tomato sauce, mozzarella, basil, fried vegetables', { isVegetarian: true }),

  // ─── SPECIALTY PIZZA ───
  item(PIZZA_SPECIALTY_ID, 'Algeroise', 'الجزروان', 800, 'Tomato sauce, mozzarella, basil, camembert cheese, mergeuze, egg'),
  item(PIZZA_SPECIALTY_ID, 'Philly Cheese Steak Pizza', 'فيلي تشيز ستيك', 1200, 'Tomato sauce, mozzarella, basil, onion, pepper, beef steak', { isFeatured: true, isNew: true }),
  item(PIZZA_SPECIALTY_ID, 'Parmigiana', 'بارميجيانا', 900, 'Tomato sauce, mozzarella, basil, Parmigianino cheese, breaded chicken'),
  item(PIZZA_SPECIALTY_ID, 'Three Cheeses', 'ثلاث أجبان', 800, 'Tomato sauce, mozzarella, camembert, gruyere, basil'),

  // ─── PIZZA PEPPERONI / FUMATO ───
  item(PIZZA_PEPPERONI_ID, 'Chicken Pizza', 'تشيكن', 600, 'Tomato sauce, mozzarella, basil, chicken'),
  item(PIZZA_PEPPERONI_ID, 'Tona Fisher', 'تونة فيشر', 650, 'Tomato sauce, mozzarella, basil, thon fish'),
  item(PIZZA_PEPPERONI_ID, 'Beef Pizza', 'لحم مفروم', 700, 'Tomato sauce, mozzarella, basil, minced meat'),
  item(PIZZA_PEPPERONI_ID, 'Four Cheeses', 'أربع أجبان', 900, 'Cheese sauce, mozzarella, basil, camembert, gruyere, Parmigianino', { isVegetarian: true }),
  item(PIZZA_PEPPERONI_ID, 'Chevre Miel', 'جبن ماعز و عسل', 1100, 'Cheese sauce, mozzarella, basil, goat cheese, chicken, honey', { isNew: true }),
  item(PIZZA_PEPPERONI_ID, 'Norvigienne', 'نورفيجيان', 700, 'Cheese sauce, mozzarella, basil, smoked chicken'),
  item(PIZZA_PEPPERONI_ID, 'Buffalo', 'بوفالو تشيكن', 750, 'Buffalo sauce, mozzarella, spicy chicken', { isSpicy: true }),

  // ─── TACOS ───
  item(TACOS_ID, 'Chicken Tacos', 'تاكوس تشيكن', 400, 'Sauce, cheese sauce, chicken, fries, cheese', { isFeatured: true }),
  item(TACOS_ID, 'Beef Tacos', 'تاكوس لحم', 500, 'Sauce, cheese sauce, beef, fries, cheese'),
  item(TACOS_ID, 'Mergeuze Tacos', 'تاكوس مرقاز', 500, 'Sauce, cheese sauce, mergeuze, fries, cheese'),
  item(TACOS_ID, 'Kebda Tacos', 'تاكوس كبدة', 500, 'Sauce, cheese sauce, kebda, fries, cheese'),
  item(TACOS_ID, 'Crispy Chicken Tacos', 'تشيكن كرايسبي', 600, 'Sauce, cheese sauce, crispy chicken, fries, cheese'),
  item(TACOS_ID, 'Mixed Tacos', 'تاكوس ميكسد', 700, 'Mixed fillings, fries, cheese', { isFeatured: true, isNew: true }),

  // ─── FAJITAS ───
  item(FAJITAS_ID, 'Chicken Fajitas', 'فاهيتا تشيكن', 600, 'Grilled chicken fajitas with peppers and onions'),
  item(FAJITAS_ID, 'Philly Cheese Steak Fajitas', 'فاهيتا فيلي تشيز ستيك', 900, 'Philly cheese steak fajitas'),

  // ─── BURRITOS ───
  item(BURRITO_ID, 'Burrito Beef', 'بوريتو لحم', 800, 'Beef burrito with all the fixings'),
  item(BURRITO_ID, 'Burrito Crispy Chicken', 'بوريتو تشيكن كرايسبي', 900, 'Crispy chicken burrito'),
  item(BURRITO_ID, 'Burrito Philly Cheese Steak', 'بوريتو فيلي تشيز ستيك', 700, 'Philly cheese steak burrito'),

  // ─── BURGERS ───
  item(BURGERS_ID, 'Basic Burger', 'بازيك برغر', 300, 'Sauce, tomato, onion, egg, lettuce, beef (40g)'),
  item(BURGERS_ID, 'Classic Burger', 'كلاسيك برغر', 400, 'Sauce, tomato, lettuce, onion, beef (60g), cheese sliced'),
  item(BURGERS_ID, 'Crispy Burger', 'كريسبي برغر', 450, 'Sauce, tomato, lettuce, onion, double cheese sliced, chicken crispy'),
  item(BURGERS_ID, 'Chicken Burger', 'تشيكن برغر', 400, 'Sauce, tomato, lettuce, caramelized onions, chicken (80g), cheese sliced, pepper'),

  // ─── AMERICAN BURGERS ───
  item(AMERICAN_BURGERS_ID, 'American Burger', 'أمريكان برغر', 900, 'Cheese sauce, tomato, lettuce, caramelized onions, beef (180g), triple cheese sliced, sauce, pepper, pickle', { isFeatured: true }),
  item(AMERICAN_BURGERS_ID, 'Double American', 'دابل أمريكان برغر', 1600, 'Double the American Burger goodness', { isFeatured: true, isNew: true }),
  item(AMERICAN_BURGERS_ID, '911 Volcano Burger', 'فولكانو برغر', 900, 'Sauce, tomato, onion, beef (60g), double cheese, chicken (80g), caramelized onion, flaming cheese sauce', { isSpicy: true, isFeatured: true }),
  item(AMERICAN_BURGERS_ID, 'Mushrooms Beef Burger', 'ماشروم بيف برغر', 700, 'Cheese sauce, lettuce, onion, pepper, mushrooms, caramelized sauce, beef (60g), double cheese'),

  // ─── PASTA ───
  item(PASTA_ID, 'Chicken Alfredo', 'تشيكن الفريدو', 650, 'Cheese sauce, gruyere, mozzarella, chicken'),
  item(PASTA_ID, 'Bolognese', 'بولونيز', 900, 'Tomato sauce, Parmigiano, beef, onion'),
  item(PASTA_ID, '911 Pasta', '911 باستا', 1200, 'Cheese sauce, gruyere, mozzarella, Parmigiano, shrimp', { isFeatured: true, isNew: true }),

  // ─── SALADS ───
  item(SALADS_ID, 'Greek Pasta Salad', 'سلطة يونانية', 450, 'Fresh Greek-style pasta salad', { isVegetarian: true }),
  item(SALADS_ID, 'Chicken Salad', 'سلطة دجاج', 500, 'Fresh chicken salad'),
  item(SALADS_ID, 'Chicken Cesar Pasta Salad', 'سلطة سيزر باستا', 550, 'Chicken Caesar with pasta'),
  item(SALADS_ID, 'Cesar Salad', 'سلطة سيزر', 600, 'Classic Caesar salad'),

  // ─── HEAVEN FRIES ───
  item(HEAVEN_FRIES_ID, 'Box Chicken', 'بوكس تشيكن', 450, 'Sauce, fries, crispy chicken'),
  item(HEAVEN_FRIES_ID, 'Box Beef', 'بوكس بيف', 600, 'Sauce, fries, beef'),
  item(HEAVEN_FRIES_ID, 'Box 911', 'بوكس 911', 650, 'Double sauce, chicken, beef, fries', { isFeatured: true }),

  // ─── POUTINE ───
  item(POUTINE_ID, 'Poutine Chicken', 'بوتين تشيكن', 600, 'Cheese sauce, fries, sauce, cheese, chicken'),
  item(POUTINE_ID, 'Poutine Beef', 'بوتين بيف', 800, 'Cheese sauce, fries, sauce, cheese, beef'),
  item(POUTINE_ID, 'Poutine 911', 'بوتين 911', 750, 'Cheese sauce, fries, sauce, cheese, beef special', { isFeatured: true }),

  // ─── SIDES ───
  item(SIDES_ID, 'French Fries', 'بطاطس مقلية', 150, 'Crispy golden french fries', { isVegetarian: true }),
];

export const menuCategories: MenuCategory[] = [
  { id: PIZZA_NEAPOLITAN_ID, name: 'Wood Fired Pizza', nameAr: 'بيتزا حطب', sortOrder: 0, items: menuItems.filter(i => i.categoryId === PIZZA_NEAPOLITAN_ID) },
  { id: PIZZA_SPECIALTY_ID, name: 'Specialty Pizza', nameAr: 'بيتزا خاصة', sortOrder: 1, items: menuItems.filter(i => i.categoryId === PIZZA_SPECIALTY_ID) },
  { id: PIZZA_PEPPERONI_ID, name: 'Pizza Fumato', nameAr: 'بيتزا فوماتو', sortOrder: 2, items: menuItems.filter(i => i.categoryId === PIZZA_PEPPERONI_ID) },
  { id: TACOS_ID, name: 'Tacos', nameAr: 'تاكوس', sortOrder: 3, items: menuItems.filter(i => i.categoryId === TACOS_ID) },
  { id: FAJITAS_ID, name: 'Fajitas', nameAr: 'فاهيتا', sortOrder: 4, items: menuItems.filter(i => i.categoryId === FAJITAS_ID) },
  { id: BURRITO_ID, name: 'Burritos', nameAr: 'بوريتو', sortOrder: 5, items: menuItems.filter(i => i.categoryId === BURRITO_ID) },
  { id: BURGERS_ID, name: 'Burgers', nameAr: 'برغر', sortOrder: 6, items: menuItems.filter(i => i.categoryId === BURGERS_ID) },
  { id: AMERICAN_BURGERS_ID, name: 'American Burgers', nameAr: 'أمريكان برغر', sortOrder: 7, items: menuItems.filter(i => i.categoryId === AMERICAN_BURGERS_ID) },
  { id: PASTA_ID, name: 'Pasta Waves', nameAr: 'باستا', sortOrder: 8, items: menuItems.filter(i => i.categoryId === PASTA_ID) },
  { id: SALADS_ID, name: 'Gourmet Salads', nameAr: 'سلطات', sortOrder: 9, items: menuItems.filter(i => i.categoryId === SALADS_ID) },
  { id: HEAVEN_FRIES_ID, name: 'Heaven Fries', nameAr: 'فرايز السماء', sortOrder: 10, items: menuItems.filter(i => i.categoryId === HEAVEN_FRIES_ID) },
  { id: POUTINE_ID, name: 'Box Poutine', nameAr: 'بوتين', sortOrder: 11, items: menuItems.filter(i => i.categoryId === POUTINE_ID) },
  { id: SIDES_ID, name: 'Sides', nameAr: 'إضافات', sortOrder: 12, items: menuItems.filter(i => i.categoryId === SIDES_ID) },
];

export const featuredItems = menuItems.filter(i => i.isFeatured);
