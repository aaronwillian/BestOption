const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

// Must read DATABASE_URL manually if dotenv not used globally
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');
  
  const email = 'admin@bestoption.com.br';
  const password = 'admin'; // Apenas para testes locais
  const passwordHash = await bcrypt.hash(password, 10);

  const existingAdmin = await prisma.user.findUnique({
    where: { email }
  });

  if (!existingAdmin) {
    const admin = await prisma.user.create({
      data: {
        name: 'Administrador Principal',
        email,
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log('✅ Administrador criado com sucesso!');
    console.log(`Email: ${admin.email}`);
    console.log(`Senha: ${password}`);
  } else {
    console.log('⚠️ Administrador já existe no banco de dados.');
    console.log(`Email: ${existingAdmin.email}`);
  }
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
