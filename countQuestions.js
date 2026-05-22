const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  const mods = ['MATH_M1','MATH_M2','EBRW_M1','EBRW_M2'];
  for (const m of mods) {
    const c = await prisma.question.count({ where: { module: m } });
    console.log(m + ':' + c);
  }
  const t = await prisma.question.count();
  console.log('TotalDB:' + t);
  await prisma.$disconnect();
})();
