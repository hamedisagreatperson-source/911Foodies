import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding 911Foodies database...');

  // Create owner user
  const ownerPassword = await bcrypt.hash('911foodies2024', 12);
  const owner = await prisma.user.upsert({
    where: { email: 'eroussi34@gmail.com' },
    update: {},
    create: {
      email: 'eroussi34@gmail.com',
      phone: '0561306420',
      passwordHash: ownerPassword,
      firstName: 'Hamed',
      lastName: 'Owner',
      role: 'RESTAURANT_OWNER',
      isVerified: true,
      preferredLang: 'ar',
    },
  });

  // Create restaurant
  const restaurant = await prisma.restaurant.upsert({
    where: { slug: '911foodies' },
    update: {},
    create: {
      name: '911Foodies',
      nameAr: '911 فودي',
      slug: '911foodies',
      description: 'When Hunger Calls — We Answer. Pizza, Burgers, Tacos, Burritos & more.',
      descriptionAr: 'عندما يتصل الجوع — نحن نجيب',
      phone: '0561306420',
      email: 'eroussi34@gmail.com',
      address: 'Aïn Beïda, Oum El Bouaghi, Algeria',
      addressAr: 'عين البيضاء، أم البواقي، الجزائر',
      wilaya: 'Oum El Bouaghi',
      wilayaCode: 4,
      commune: 'Aïn Beïda',
      instagram: '@911foodies1',
      facebook: '61568129701934',
      openingHours: {
        mon: { open: '09:00', close: '23:00' },
        tue: { open: '09:00', close: '23:00' },
        wed: { open: '09:00', close: '23:00' },
        thu: { open: '09:00', close: '23:00' },
        fri: { open: '09:00', close: '23:00' },
        sat: { open: '09:00', close: '23:00' },
        sun: { open: '09:00', close: '23:00' },
      },
      deliveryRadius: 10,
      deliveryFee: 200,
      minOrderAmount: 500,
      estimatedDelivery: 45,
      ownerId: owner.id,
    },
  });

  // Categories
  const categories = [
    { name: 'Wood Fired Pizza', nameAr: 'بيتزا حطب', nameFr: 'Pizza au Feu de Bois', sortOrder: 0 },
    { name: 'Specialty Pizza', nameAr: 'بيتزا خاصة', nameFr: 'Pizza Spéciale', sortOrder: 1 },
    { name: 'Pizza Fumato', nameAr: 'بيتزا فوماتو', nameFr: 'Pizza Fumato', sortOrder: 2 },
    { name: 'Tacos', nameAr: 'تاكوس', nameFr: 'Tacos', sortOrder: 3 },
    { name: 'Fajitas', nameAr: 'فاهيتا', nameFr: 'Fajitas', sortOrder: 4 },
    { name: 'Burritos', nameAr: 'بوريتو', nameFr: 'Burritos', sortOrder: 5 },
    { name: 'Burgers', nameAr: 'برغر', nameFr: 'Burgers', sortOrder: 6 },
    { name: 'American Burgers', nameAr: 'أمريكان برغر', nameFr: 'Burgers Américains', sortOrder: 7 },
    { name: 'Pasta Waves', nameAr: 'باستا', nameFr: 'Pâtes', sortOrder: 8 },
    { name: 'Gourmet Salads', nameAr: 'سلطات', nameFr: 'Salades Gourmandes', sortOrder: 9 },
    { name: 'Heaven Fries', nameAr: 'فرايز السماء', nameFr: 'Frites du Paradis', sortOrder: 10 },
    { name: 'Box Poutine', nameAr: 'بوتين', nameFr: 'Poutine', sortOrder: 11 },
    { name: 'Sides', nameAr: 'إضافات', nameFr: 'Accompagnements', sortOrder: 12 },
  ];

  const createdCategories: Record<string, string> = {};
  for (const cat of categories) {
    const c = await prisma.menuCategory.create({
      data: { ...cat, restaurantId: restaurant.id },
    });
    createdCategories[cat.name] = c.id;
  }

  // Menu items from actual menu images
  const items = [
    // Wood Fired Pizza (Neapolitan)
    { cat: 'Wood Fired Pizza', name: 'Marinara', nameAr: 'مارينارا', price: 350, desc: 'Tomato sauce, basil, olive', isVegetarian: true },
    { cat: 'Wood Fired Pizza', name: 'Margarita', nameAr: 'مارغاريتا', price: 400, desc: 'Tomato sauce, mozzarella, basil', isVegetarian: true, isFeatured: true },
    { cat: 'Wood Fired Pizza', name: 'Napolitana', nameAr: 'نابوليتانا', price: 650, desc: 'Tomato sauce, mozzarella, anchovies, capers, olive' },
    { cat: 'Wood Fired Pizza', name: 'Pepperoni', nameAr: 'بيبروني', price: 800, desc: 'Tomato sauce, mozzarella, basil, pepperoni', isFeatured: true, isSpicy: true },
    { cat: 'Wood Fired Pizza', name: 'Mushrooms', nameAr: 'فطر', price: 700, desc: 'Tomato sauce, mozzarella, basil, fresh mushrooms', isVegetarian: true },
    { cat: 'Wood Fired Pizza', name: 'Vegetables', nameAr: 'خضار', price: 600, desc: 'Tomato sauce, mozzarella, basil, fried vegetables', isVegetarian: true },

    // Specialty Pizza
    { cat: 'Specialty Pizza', name: 'Algeroise', nameAr: 'الجزروان', price: 800, desc: 'Tomato sauce, mozzarella, basil, camembert cheese, mergeuze, egg' },
    { cat: 'Specialty Pizza', name: 'Philly Cheese Steak Pizza', nameAr: 'فيلي تشيز ستيك', price: 1200, desc: 'Tomato sauce, mozzarella, basil, onion, pepper, beef steak', isFeatured: true, isNew: true },
    { cat: 'Specialty Pizza', name: 'Parmigiana', nameAr: 'بارميجيانا', price: 900, desc: 'Tomato sauce, mozzarella, basil, Parmigianino cheese, breaded chicken' },
    { cat: 'Specialty Pizza', name: 'Three Cheeses', nameAr: 'ثلاث أجبان', price: 800, desc: 'Tomato sauce, mozzarella, camembert, gruyere, basil' },

    // Pizza Fumato
    { cat: 'Pizza Fumato', name: 'Chicken Pizza', nameAr: 'تشيكن', price: 600, desc: 'Tomato sauce, mozzarella, basil, chicken' },
    { cat: 'Pizza Fumato', name: 'Tona Fisher', nameAr: 'تونة فيشر', price: 650, desc: 'Tomato sauce, mozzarella, basil, thon fish' },
    { cat: 'Pizza Fumato', name: 'Beef Pizza', nameAr: 'لحم مفروم', price: 700, desc: 'Tomato sauce, mozzarella, basil, minced meat' },
    { cat: 'Pizza Fumato', name: 'Four Cheeses', nameAr: 'أربع أجبان', price: 900, desc: 'Cheese sauce, mozzarella, basil, camembert, gruyere, Parmigianino', isVegetarian: true },
    { cat: 'Pizza Fumato', name: 'Chevre Miel', nameAr: 'جبن ماعز و عسل', price: 1100, desc: 'Cheese sauce, mozzarella, basil, goat cheese, chicken, honey', isNew: true },
    { cat: 'Pizza Fumato', name: 'Norvigienne', nameAr: 'نورفيجيان', price: 700, desc: 'Cheese sauce, mozzarella, basil, smoked chicken' },
    { cat: 'Pizza Fumato', name: 'Buffalo', nameAr: 'بوفالو تشيكن', price: 750, desc: 'Buffalo sauce, mozzarella, spicy chicken', isSpicy: true },

    // Tacos
    { cat: 'Tacos', name: 'Chicken Tacos', nameAr: 'تاكوس تشيكن', price: 400, desc: 'Sauce, cheese sauce, chicken, fries, cheese', isFeatured: true },
    { cat: 'Tacos', name: 'Beef Tacos', nameAr: 'تاكوس لحم', price: 500, desc: 'Sauce, cheese sauce, beef, fries, cheese' },
    { cat: 'Tacos', name: 'Mergeuze Tacos', nameAr: 'تاكوس مرقاز', price: 500, desc: 'Sauce, cheese sauce, mergeuze, fries, cheese' },
    { cat: 'Tacos', name: 'Kebda Tacos', nameAr: 'تاكوس كبدة', price: 500, desc: 'Sauce, cheese sauce, kebda, fries, cheese' },
    { cat: 'Tacos', name: 'Crispy Chicken Tacos', nameAr: 'تشيكن كرايسبي', price: 600, desc: 'Sauce, cheese sauce, crispy chicken, fries, cheese' },
    { cat: 'Tacos', name: 'Mixed Tacos', nameAr: 'تاكوس ميكسد', price: 700, desc: 'Mixed fillings, fries, cheese', isFeatured: true, isNew: true },

    // Fajitas
    { cat: 'Fajitas', name: 'Chicken Fajitas', nameAr: 'فاهيتا تشيكن', price: 600, desc: 'Grilled chicken fajitas with peppers and onions' },
    { cat: 'Fajitas', name: 'Philly Cheese Steak Fajitas', nameAr: 'فاهيتا فيلي تشيز ستيك', price: 900, desc: 'Philly cheese steak fajitas' },

    // Burritos
    { cat: 'Burritos', name: 'Burrito Beef', nameAr: 'بوريتو لحم', price: 800, desc: 'Beef burrito with all the fixings' },
    { cat: 'Burritos', name: 'Burrito Crispy Chicken', nameAr: 'بوريتو تشيكن كرايسبي', price: 900, desc: 'Crispy chicken burrito' },
    { cat: 'Burritos', name: 'Burrito Philly Cheese Steak', nameAr: 'بوريتو فيلي تشيز ستيك', price: 700, desc: 'Philly cheese steak burrito' },

    // Burgers
    { cat: 'Burgers', name: 'Basic Burger', nameAr: 'بازيك برغر', price: 300, desc: 'Sauce, tomato, onion, egg, lettuce, beef (40g)' },
    { cat: 'Burgers', name: 'Classic Burger', nameAr: 'كلاسيك برغر', price: 400, desc: 'Sauce, tomato, lettuce, onion, beef (60g), cheese sliced' },
    { cat: 'Burgers', name: 'Crispy Burger', nameAr: 'كريسبي برغر', price: 450, desc: 'Sauce, tomato, lettuce, onion, double cheese, chicken crispy' },
    { cat: 'Burgers', name: 'Chicken Burger', nameAr: 'تشيكن برغر', price: 400, desc: 'Sauce, tomato, lettuce, caramelized onions, chicken (80g), cheese, pepper' },

    // American Burgers
    { cat: 'American Burgers', name: 'American Burger', nameAr: 'أمريكان برغر', price: 900, desc: 'Cheese sauce, tomato, lettuce, caramelized onions, beef (180g), triple cheese, sauce, pepper, pickle', isFeatured: true },
    { cat: 'American Burgers', name: 'Double American', nameAr: 'دابل أمريكان برغر', price: 1600, desc: 'Double the American Burger goodness', isFeatured: true, isNew: true },
    { cat: 'American Burgers', name: '911 Volcano Burger', nameAr: 'فولكانو برغر', price: 900, desc: 'Sauce, tomato, onion, beef (60g), double cheese, chicken (80g), caramelized onion, flaming cheese sauce', isSpicy: true, isFeatured: true },
    { cat: 'American Burgers', name: 'Mushrooms Beef Burger', nameAr: 'ماشروم بيف برغر', price: 700, desc: 'Cheese sauce, lettuce, onion, pepper, mushrooms, caramelized sauce, beef (60g), double cheese' },

    // Pasta Waves
    { cat: 'Pasta Waves', name: 'Chicken Alfredo', nameAr: 'تشيكن الفريدو', price: 650, desc: 'Cheese sauce, gruyere, mozzarella, chicken' },
    { cat: 'Pasta Waves', name: 'Bolognese', nameAr: 'بولونيز', price: 900, desc: 'Tomato sauce, Parmigiano, beef, onion' },
    { cat: 'Pasta Waves', name: '911 Pasta', nameAr: '911 باستا', price: 1200, desc: 'Cheese sauce, gruyere, mozzarella, Parmigiano, shrimp', isFeatured: true, isNew: true },

    // Gourmet Salads
    { cat: 'Gourmet Salads', name: 'Greek Pasta Salad', nameAr: 'سلطة يونانية', price: 450, desc: 'Fresh Greek-style pasta salad', isVegetarian: true },
    { cat: 'Gourmet Salads', name: 'Chicken Salad', nameAr: 'سلطة دجاج', price: 500, desc: 'Fresh chicken salad' },
    { cat: 'Gourmet Salads', name: 'Chicken Cesar Pasta Salad', nameAr: 'سلطة سيزر باستا', price: 550, desc: 'Chicken Caesar with pasta' },
    { cat: 'Gourmet Salads', name: 'Cesar Salad', nameAr: 'سلطة سيزر', price: 600, desc: 'Classic Caesar salad' },

    // Heaven Fries
    { cat: 'Heaven Fries', name: 'Box Chicken', nameAr: 'بوكس تشيكن', price: 450, desc: 'Sauce, fries, crispy chicken' },
    { cat: 'Heaven Fries', name: 'Box Beef', nameAr: 'بوكس بيف', price: 600, desc: 'Sauce, fries, beef' },
    { cat: 'Heaven Fries', name: 'Box 911', nameAr: 'بوكس 911', price: 650, desc: 'Double sauce, chicken, beef, fries', isFeatured: true },

    // Box Poutine
    { cat: 'Box Poutine', name: 'Poutine Chicken', nameAr: 'بوتين تشيكن', price: 600, desc: 'Cheese sauce, fries, sauce, cheese, chicken' },
    { cat: 'Box Poutine', name: 'Poutine Beef', nameAr: 'بوتين بيف', price: 800, desc: 'Cheese sauce, fries, sauce, cheese, beef' },
    { cat: 'Box Poutine', name: 'Poutine 911', nameAr: 'بوتين 911', price: 750, desc: 'Cheese sauce, fries, sauce, cheese, beef special', isFeatured: true },

    // Sides
    { cat: 'Sides', name: 'French Fries', nameAr: 'بطاطس مقلية', price: 150, desc: 'Crispy golden french fries', isVegetarian: true },
  ];

  for (const item of items) {
    await prisma.menuItem.create({
      data: {
        restaurantId: restaurant.id,
        categoryId: createdCategories[item.cat],
        name: item.name,
        nameAr: item.nameAr,
        price: item.price,
        description: item.desc,
        isAvailable: true,
        isFeatured: (item as any).isFeatured || false,
        isNew: (item as any).isNew || false,
        isSpicy: (item as any).isSpicy || false,
        isVegetarian: (item as any).isVegetarian || false,
        isHalal: true,
      },
    });
  }

  console.log(`Seeded ${items.length} menu items across ${categories.length} categories`);
  console.log('Done!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
