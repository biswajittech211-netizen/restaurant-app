const mongoose = require('mongoose');
require('dotenv').config();
const MenuItem = require('./models/MenuItem');

const menuItems = [
  {
    name: 'Classic Margherita Pizza',
    description: 'Traditional pizza with fresh tomatoes, mozzarella, and basil.',
    price: 350,
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'Authentic Italian pasta with eggs, cheese, pancetta, and black pepper.',
    price: 450,
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Grilled Garlic Bread',
    description: 'Crispy baguette slices toasted with garlic butter and herbs.',
    price: 90,
    imageUrl: 'https://tse1.mm.bing.net/th/id/OIP.0Es0PtByKCQN31KjVOVbtwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Chicken Tikka Masala',
    description: 'Roasted marinated chicken chunks in a spiced curry sauce.',
    price: 400,
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Fresh Garden Salad',
    description: 'Mixed greens with cherry tomatoes, cucumbers, and a light vinaigrette.',
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a molten center, served warm.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurant', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(async () => {
    console.log('Connected to MongoDB.');

    // Clear existing items
    await MenuItem.deleteMany();
    console.log('Cleared existing menu items.');

    // Insert new items
    await MenuItem.insertMany(menuItems);
    console.log('Successfully seeded menu items!');

    process.exit();
  })
  .catch((err) => {
    console.error('Error connecting to database:', err);
    process.exit(1);
  });
