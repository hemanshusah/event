const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Robust dotenv lookup
if (fs.existsSync('.env')) {
  dotenv.config();
} else if (fs.existsSync(path.join(__dirname, '../../../.env'))) {
  dotenv.config({ path: path.join(__dirname, '../../../.env') });
} else if (fs.existsSync(path.join(__dirname, '../../../../.env'))) {
  dotenv.config({ path: path.join(__dirname, '../../../../.env') });
} else {
  dotenv.config();
}

const { runMigrations } = require('../config/database');

const run = async () => {
  try {
    await runMigrations();
    console.log('✅ Migrations completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration run failed:', error);
    process.exit(1);
  }
};

run();
