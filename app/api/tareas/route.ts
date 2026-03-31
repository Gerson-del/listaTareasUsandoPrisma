import { NextRequest, NextResponse } from "next/server";
import { Prisma, PrismaClient } from "@prisma/client";

// 10 / 10 (HAcer completito)

// 10 /10
const prisma = new PrismaClient();

// 15 / 15 funcion get (usando prisma)

export async function GET() {
  const tareas = await prisma.tarea.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(tareas);
}

// crear tarea (usando prisma) 20 /20

export async function POST(request: Request) {
  const body = await request.json();
  const nueva = await prisma.tarea.create({
    data: {
      texto: body.texto || "",
      categoria: body.categoria || "Personal",
      prioridad: body.prioridad || "Media",
    },
  });
  return NextResponse.json(nueva);
}

// actualizar (usando prisma) 15 / 15

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, completada, categoria, prioridad, texto } = body;

  const dataToUpdate: any = {};

  if (completada !== undefined) dataToUpdate.completada = completada;
  if (categoria !== undefined) dataToUpdate.categoria = categoria;
  if (prioridad !== undefined) dataToUpdate.prioridad = prioridad;
  if (texto !== undefined) dataToUpdate.texto = texto;

  const actualizada = await prisma.tarea.update({
    where: { id: Number(id) },
    data: dataToUpdate,
  });

  return NextResponse.json(actualizada);
}

// borrar tarea (usando prisma) 5/5

export async function DELETE(request: Request) {
  const body = await request.json();
  const { id } = body;

  await prisma.tarea.delete({
    where: { id: Number(id) },
  });

  return NextResponse.json({ message: "Tarea eliminada" });
}
