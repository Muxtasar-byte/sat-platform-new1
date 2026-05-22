const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
(async () => {
  const exams = await prisma.testExam.findMany({
    orderBy: { testDate: { testDate: 'desc' } },
    include: {
      testDate: true,
      modules: {
        include: { testAttempts: true },
      },
    },
  });

  const response = exams.map((exam) => ({
    id: exam.id,
    test_date: exam.testDate.testDate.toISOString().split('T')[0],
    month: exam.testDate.month,
    year: exam.testDate.year,
    status: exam.testDate.status,
    official_name: exam.officialName,
    sections: exam.modules.reduce((acc, m) => {
      const key = m.section;
      acc[key] = acc[key] || {};
      const moduleKey = `module${m.moduleNumber}`;
      const latestAttempt = Array.isArray(m.testAttempts) && m.testAttempts.length > 0 ? m.testAttempts[0] : null;
      acc[key][moduleKey] = {
        id: m.id,
        question_count: m.questionCount,
        duration_minutes: m.durationMinutes,
        user_attempt: latestAttempt
          ? {
              id: latestAttempt.id,
              status: latestAttempt.status,
              accuracy_percentage: latestAttempt.accuracyPercentage,
              completed_at: latestAttempt.completedAt,
            }
          : { status: 'not_started' },
      };
      return acc;
    }, {}),
  }));

  const pastExams = response.filter((e) => e.status === 'past' || e.status === 'current');
  console.log(JSON.stringify(pastExams, null, 2));
  await prisma.$disconnect();
})();
