import vegMomos    from '../assets/images/veg_momos.png'
import paneerMomos  from '../assets/images/paneer_momos.png'
import chickenMomos from '../assets/images/chicken_momos.png'
import friedMomos   from '../assets/images/fried_momos.png'
import tandooriMomos from '../assets/images/tandoori_momos.png'

/**
 * Product data for The Momo Makers menu.
 * Each product has an id, name, description, price, and image.
 */
export const products = [
  {
    id: 1,
    name: 'Veg Momos',
    description: 'Fresh seasonal veggies wrapped in hand-rolled dough, steamed to soft perfection. Light, healthy & absolutely delicious.',
    price: '₹60',
    image: vegMomos,
    badge: 'Best Seller',
    badgeColor: 'bg-green-500',
  },
  {
    id: 2,
    name: 'Paneer Momos',
    description: 'Creamy cottage cheese mixed with aromatic spices, stuffed into delicate dough pockets. A vegetarian indulgence.',
    price: '₹80',
    image: paneerMomos,
    badge: 'Fan Favourite',
    badgeColor: 'bg-brand-yellow',
  },
  {
    id: 3,
    name: 'Chicken Momos',
    description: 'Juicy minced chicken seasoned with ginger, garlic & fresh herbs. Served steaming hot with our signature red chutney.',
    price: '₹90',
    image: chickenMomos,
    badge: null,
    badgeColor: null,
  },
  {
    id: 4,
    name: 'Fried Momos',
    description: 'Classic steamed momos deep-fried to golden crispy perfection. The crunch you can hear from a mile away!',
    price: '₹70',
    image: friedMomos,
    badge: 'Crispy Pick',
    badgeColor: 'bg-brand-orange',
  },
  {
    id: 5,
    name: 'Tandoori Momos',
    description: 'Smoky, charred momos marinated in rich tandoori spices. A bold street-food experience in every bite.',
    price: '₹100',
    image: tandooriMomos,
    badge: 'Spicy 🌶️',
    badgeColor: 'bg-brand-red',
  },
]
