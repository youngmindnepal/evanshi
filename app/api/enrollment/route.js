import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, programId, internshipId } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Find or create user
    let user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name,
          email,
          phone,
          role: 'STUDENT',
        },
      });
    }

    // Check existing enrollment
    if (programId) {
      const existing = await prisma.enrollment.findFirst({
        where: {
          userId: user.id,
          programId,
          status: { not: 'REJECTED' },
        },
      });

      if (existing) {
        return NextResponse.json(
          { error: 'Already enrolled in this program' },
          { status: 409 }
        );
      }
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        userId: user.id,
        programId: programId || null,
        internshipId: internshipId || null,
        status: 'PENDING',
      },
      include: {
        program: true,
        internship: true,
      },
    });

    return NextResponse.json(
      { message: 'Enrollment successful', enrollment },
      { status: 201 }
    );
  } catch (error) {
    console.error('Enrollment error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
