import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("123", 10);

  // Usuarios de prueba
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      name: "Entrenador Demo",
      password: passwordHash,
      role: "TRAINER",
    },
  });

  const socio = await prisma.user.upsert({
    where: { username: "socio" },
    update: {},
    create: {
      username: "socio",
      name: "Socio Demo",
      password: passwordHash,
      role: "MEMBER",
    },
  });

  // Catálogo de ejercicios
  const exerciseNames = [
    "Sentadilla",
    "Press de banca",
    "Peso muerto",
    "Dominadas",
    "Press militar",
    "Remo con barra",
  ];

  for (const name of exerciseNames) {
    await prisma.exercise.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Rutina de ejemplo para el socio (solo si todavía no tiene)
  const existing = await prisma.routineExercise.count({
    where: { userId: socio.id },
  });

  if (existing === 0) {
    const sentadilla = await prisma.exercise.findUnique({ where: { name: "Sentadilla" } });
    const banca = await prisma.exercise.findUnique({ where: { name: "Press de banca" } });
    const remo = await prisma.exercise.findUnique({ where: { name: "Remo con barra" } });
    const muerto = await prisma.exercise.findUnique({ where: { name: "Peso muerto" } });

    await prisma.routineExercise.createMany({
      data: [
        { userId: socio.id, exerciseId: sentadilla.id, week: 1, day: "Lunes", sets: 4, reps: 8, weight: 60 },
        { userId: socio.id, exerciseId: banca.id, week: 1, day: "Lunes", sets: 4, reps: 8, weight: 50 },
        { userId: socio.id, exerciseId: remo.id, week: 1, day: "Miércoles", sets: 3, reps: 10, weight: 40 },
        { userId: socio.id, exerciseId: muerto.id, week: 1, day: "Viernes", sets: 3, reps: 5, weight: 80 },
      ],
    });
  }

  console.log("Seed completado:");
  console.log(`  Entrenador -> usuario: ${admin.username} / clave: 123`);
  console.log(`  Socio      -> usuario: ${socio.username} / clave: 123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });