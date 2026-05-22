const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
(async () => {
  const exams = await prisma.testExam.findMany({
    include: { testDate: true, modules: { include: { moduleQuestions: true } } },
    orderBy: { createdAt: 'desc' },
  });
  if (exams.length === 0) {
    console.log('No exams found');
  } else {
    exams.forEach((e) => {
      console.log('---');
      console.log('id:', e.id);
      console.log('officialName:', e.officialName);
      console.log('testDate:', e.testDate?.testDate);
      console.log('month:', e.testDate?.month);
      console.log('year:', e.testDate?.year);
      console.log('status:', e.testDate?.status);
      console.log('modules:', e.modules.map(m => ({ section: m.section, moduleNumber: m.moduleNumber, questionCount: m.questionCount, id: m.id }))); 
    });
  }
  await prisma.$disconnect();
})();
