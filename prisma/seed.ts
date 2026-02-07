const { PrismaClient, Role } = require('@prisma/client');
const prisma = new PrismaClient();
const submissionConfig = require('../submission.json');

async function main() {
  const tenantSlug = submissionConfig.tenantSlug;
  const adminCreds = submissionConfig.testCredentials.adminUser;
  const memberCreds = submissionConfig.testCredentials.memberUser;

  // Create Tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: tenantSlug },
    update: {},
    create: {
      name: 'Acme Corp',
      slug: tenantSlug,
    },
  });

  console.log({ tenant });

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: adminCreds.email },
    update: {
      password: adminCreds.password,
      role: Role.ADMIN,
      tenantId: tenant.id,
    },
    create: {
      email: adminCreds.email,
      name: 'Admin User',
      password: adminCreds.password,
      role: Role.ADMIN,
      tenantId: tenant.id,
    },
  });

  console.log({ admin });

  // Create Member User
  const member = await prisma.user.upsert({
    where: { email: memberCreds.email },
    update: {
      password: memberCreds.password,
      role: Role.MEMBER,
      tenantId: tenant.id,
    },
    create: {
      email: memberCreds.email,
      name: 'Member User',
      password: memberCreds.password,
      role: Role.MEMBER,
      tenantId: tenant.id,
    },
  });

  console.log({ member });

  // Create Sample Analytics Data
  await prisma.analyticsData.createMany({
    data: [
      { value: 100, category: 'Sales', tenantId: tenant.id },
      { value: 200, category: 'Visitors', tenantId: tenant.id },
      { value: 50, category: 'Bounce Rate', tenantId: tenant.id },
      { value: 150, category: 'Signups', tenantId: tenant.id },
      { value: 300, category: 'Retention', tenantId: tenant.id },
    ],
  });

  console.log('Seeded analytics data');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
