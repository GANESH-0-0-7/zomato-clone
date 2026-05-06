export const restaurants = [
  {
    name: 'The Spice Route',
    cuisine: ['North Indian', 'Mughlai', 'Kebabs'],
    location: 'Connaught Place',
    rating: 4.6,
    deliveryTime: '28 min',
    costForTwo: 850,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80',
    foods: [
      {
        name: 'Butter Chicken',
        description: 'Creamy tomato gravy, charred chicken tikka, and fresh cream.',
        price: 360,
        category: 'Main Course',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Paneer Lababdar',
        description: 'Soft paneer cubes in a rich onion tomato masala.',
        price: 295,
        category: 'Main Course',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    name: 'Urban Tandoor',
    cuisine: ['Biryani', 'Hyderabadi', 'Indian'],
    location: 'Indiranagar',
    rating: 4.4,
    deliveryTime: '35 min',
    costForTwo: 700,
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1200&q=80',
    foods: [
      {
        name: 'Chicken Dum Biryani',
        description: 'Long-grain rice layered with slow-cooked chicken and saffron.',
        price: 330,
        category: 'Biryani',
        isVeg: false,
        image: 'https://images.unsplash.com/photo-1563379091339-03246963d96a?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Veg Galouti Kebab',
        description: 'Soft spiced kebabs served with mint chutney.',
        price: 220,
        category: 'Starters',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    name: 'Little Italy House',
    cuisine: ['Italian', 'Pizza', 'Pasta'],
    location: 'Bandra West',
    rating: 4.7,
    deliveryTime: '24 min',
    costForTwo: 950,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    foods: [
      {
        name: 'Margherita Pizza',
        description: 'San Marzano tomato, basil, and fresh mozzarella.',
        price: 410,
        category: 'Pizza',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Penne Arrabbiata',
        description: 'Penne tossed in a spicy garlic tomato sauce.',
        price: 340,
        category: 'Pasta',
        isVeg: true,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80'
      }
    ]
  }
];
