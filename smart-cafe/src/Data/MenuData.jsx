// --- 1. IMPORT LOCAL IMAGES ---
// Ensure these files exist in src/assets/images/
import espressoImg from '../assets/images/espresso.jpg';
import cappuccinoImg from '../assets/images/cappuccino.jpg';
import filterCoffeeImg from '../assets/images/filter-coffee.jpg';
import latteImg from '../assets/images/latte.jpg';
import coldCoffeeImg from '../assets/images/cold-coffee.jpg';
import americanoImg from '../assets/images/americano.jpg';

import masalaChaiImg from '../assets/images/masala-chai.jpg';
import gingerChaiImg from '../assets/images/ginger-chai.jpg';
import elaichiChaiImg from '../assets/images/elaichi-chai.jpg';
import icedTeaImg from '../assets/images/iced-tea.jpg';
import blackTeaImg from '../assets/images/black-tea.jpg';
import greenTeaImg from '../assets/images/green-tea.jpg';

import parlegImg from '../assets/images/parle-g.jpg';
import marieImg from '../assets/images/marie-gold.jpg';
import bourbonImg from '../assets/images/bourbon.jpg';
import oatmealImg from '../assets/images/oatmeal-cookies.jpg';

// --- 2. DEFINE MENU DATA ---
export const menuItems = [
    // --- COFFEE ITEMS ---
    { id: 1, name: 'Espresso', category: 'Coffee', strength: 'Strong', price: 75.00, description: 'Concentrated shot. Bold flavor.', image: espressoImg },
    { id: 2, name: 'Cappuccino', category: 'Coffee', strength: 'Medium', price: 80.00, description: 'Equal parts espresso, milk, and foam.', image: cappuccinoImg },
    { id: 3, name: 'Filter Coffee', category: 'Coffee', strength: 'Strong', price: 65.00, description: 'Authentic South Indian decoction with milk.', image: filterCoffeeImg },
    { id: 4, name: 'Latte', category: 'Coffee', strength: 'Lite', price: 85.00, description: 'Milk-heavy with a light foam layer.', image: latteImg },
    { id: 5, name: 'Cold Coffee', category: 'Coffee', strength: 'Medium', price: 80.00, description: 'Blended coffee shake, sweet and chilled.', image: coldCoffeeImg },
    { id: 6, name: 'Americano', category: 'Coffee', strength: 'Lite', price: 60.00, description: 'Diluted espresso, classic strength.', image: americanoImg },
    
    // --- TEA ITEMS ---
    { id: 10, name: 'Masala Chai', category: 'Tea', strength: 'Medium', price: 30.00, description: 'Spiced Indian tea brewed with milk.', image: masalaChaiImg },
    { id: 11, name: 'Ginger Chai', category: 'Tea', strength: 'Strong', price: 35.00, description: 'Invigorating tea with fresh ginger.', image: gingerChaiImg },
    { id: 12, name: 'Elaichi Chai', category: 'Tea', strength: 'Lite', price: 30.00, description: 'Mild tea flavored with crushed cardamom.', image: elaichiChaiImg },
    { id: 13, name: 'Lemon Iced Tea', category: 'Tea', strength: 'Lite', price: 35.00, description: 'Refreshing black tea with lemon juice.', image: icedTeaImg },
    { id: 14, name: 'Black Tea', category: 'Tea', strength: 'Strong', price: 25.00, description: 'Classic robust liquor tea.', image: blackTeaImg },
    { id: 15, name: 'Green Tea', category: 'Tea', strength: 'Lite', price: 20.00, description: 'Healthy, unfermented mild tea.', image: greenTeaImg },
    
    // --- BISCUIT ITEMS ---
    { id: 20, name: 'Parle-G', category: 'Biscuits', strength: 'N/A', price: 20.00, description: 'The original Indian glucose biscuit.', image: parlegImg },
    { id: 21, name: 'Marie Gold', category: 'Biscuits', strength: 'N/A', price: 35.00, description: 'Light, crisp biscuits, perfect for dipping.', image: marieImg },
    { id: 22, name: 'Bourbon', category: 'Biscuits', strength: 'N/A', price: 50.00, description: 'Chocolate cream sandwich biscuits.', image: bourbonImg },
    { id: 23, name: 'Oatmeal Cookies', category: 'Biscuits', strength: 'N/A', price: 45.00, description: 'Hearty, fiber-rich oatmeal cookies.', image: oatmealImg },
];