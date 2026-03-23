const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const required = [
  'DATABASE_URL', 'JWT_SECRET',
  'BREVO_API_KEY', 'BREVO_SENDER_EMAIL',
];

required.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`⚠️  Missing env variable: ${key}`);
  }
});

const appwriteVars = [
  'APPWRITE_ENDPOINT',
  'APPWRITE_PROJECT_ID',
  'APPWRITE_API_KEY',
  'APPWRITE_BUCKET_ID',
];

const providedCount = appwriteVars.filter((key) => !!process.env[key]).length;
if (providedCount > 0 && providedCount < appwriteVars.length) {
  console.warn('⚠️  Incomplete Appwrite configuration. Set APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY, APPWRITE_BUCKET_ID.');
}
