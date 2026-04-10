/**
 * Script para poblar la base de datos con usuarios iniciales.
 * Ejecutar con: node src/seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUsers = [
  {
    nombre: 'Administrador',
    email: 'admin@admin.com',
    password: '1234',
    role: 'admin',
    provincia: 'Buenos Aires',
  },
  {
    nombre: 'Cliente Demo',
    email: 'cliente@cliente.com',
    password: '1234',
    role: 'client',
    provincia: 'Córdoba',
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    for (const userData of seedUsers) {
      const exists = await User.findOne({ email: userData.email });
      if (exists) {
        console.log(`⚠️  Usuario ${userData.email} ya existe, se omite.`);
        continue;
      }
      const user = new User(userData);
      await user.save();
      console.log(`✅ Usuario creado: ${userData.email} (${userData.role})`);
    }

    console.log('\n Seed completado!');
    process.exit(0);
  } catch (err) {
    console.error(' Error en seed:', err.message);
    process.exit(1);
  }
}

seed();
