const mongoose = require('mongoose');
require('dotenv').config();
const Category = require('./models/Category');

const categories = [
  'Accounting and Finance',
  'Administrative Assistance',
  'Administrative and Office Support',
  'Agriculture and Animal Care',
  'Agriculture and Forestry',
  'Agriculture, Food and Natural Resources',
  'Animal Care',
  'Architecture',
  'Architecture and Construction',
  'Architecture and Engineering',
  'Architecture, Construction and Design',
  'Arts and Entertainment',
  'Arts, Audio/Video Technology and Communications',
  'Arts, Media and Design',
  'Automotive',
  'Aviation',
  'Banking',
  'Banking and Finance',
  'Beauty and Wellness',
  'Biotechnology and Pharmaceuticals',
  'Business',
  'Business Development',
  'Business Management and Administration',
  'Chemical Engineering',
  'Childcare',
  'Civil Engineering',
  'Cleaning and Sanitation',
  'Communications',
  'Community and Social Service',
  'Construction',
  'Consulting',
  'Customer Service',
  'Dental',
  'Design',
  'Driving',
  'Education and Information',
  'Education and Instruction',
  'Education and Training',
  'Electrical Engineering',
  'Energy and Utilities',
  'Engineering',
  'Engineering and Technology',
  'Entertainment',
  'Environmental',
  'Fashion and Apparel',
  'Finance',
  'Food and Beverage',
  'Food Preparation and Service',
  'Government',
  'Government and Public Administration',
  'Healthcare',
  'Health Science',
  'Hospitality and Tourism',
  'Human Resources',
  'Human Services',
  'Industrial Engineering',
  'Information Design and Documentation',
  'Information Technology',
  'Information Technology and Internet',
  'Installation and Maintenance',
  'Insurance',
  'IT Operations and Helpdesk',
  'Law Enforcement',
  'Law, Public Safety, Corrections and Security',
  'Legal',
  'Loading and Stocking',
  'Logistic Support',
  'Logistics and Supply Chain',
  'Management',
  'Manufacturing',
  'Marketing',
  'Marketing, PR and Advertising',
  'Mathematics',
  'Mechanical Engineering',
  'Media and Communications',
  'Medical and Health',
  'Medical Information',
  'Medical Technician',
  'Military',
  'Mining',
  'Non-Profit and Volunteering',
  'Nonprofit Sector',
  'Nursing',
  'Personal Care and Home Health',
  'Pharmacy',
  'Physicians and Surgeons',
  'Production and Manufacturing',
  'Project Management',
  'Real Estate',
  'Retail',
  'Retail and Wholesale',
  'Retail, Sales and Food',
  'Sales',
  'Sales and Business Development',
  'Science and Research',
  'Science, Technology, Engineering and Mathematics',
  'Scientific Research and Development',
  'Security',
  'Security and Public Safety',
  'Skilled Trade and Craft',
  'Social Science',
  'Social Services',
  'Software Development',
  'Software, QA and DBA',
  'Sports',
  'Sports and Fitness',
  'Systems, Network and Technical Support',
  'Telecommunications',
  'Therapy',
  'Transportation',
  'Transportation and Logistics',
  'Transportation, Distribution and Logistics',
  'Transportation, Logistics and Warehouse',
  'Travel',
  'TV, Film and Video',
  'Veterinary',
  'Web and Information Design',
  'Writing and Editing'
];

async function seedCategories() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://tikavalery_db_user:J03mca600d7w8vqD@cluster0.dbd6nw5.mongodb.net/biggiz?retryWrites=true&w=majority';
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');

    // Insert categories
    const categoryDocs = categories.map(name => ({
      name,
      slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
      isActive: true
    }));

    await Category.insertMany(categoryDocs);
    console.log(`Successfully seeded ${categories.length} categories`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
}

seedCategories();
