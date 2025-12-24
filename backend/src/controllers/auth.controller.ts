import { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
// import { sendOtpToPhoneNumber } from './smsService'; // Implement your SMS service for OTP

import prisma from '@/providers/prisma';
import { SECRET_KEY } from '@config';
import { generateEmailVerificationToken } from '@/utils/otp';
import { RequestWithUser } from '@/interfaces/auth.interface';

// Controller for user registration with email and password
export const registerWithEmailPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Check if user with this email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Hash and salt the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = await prisma.user.create({
      data: { email, password: hashedPassword, firstName, lastName },
    });

    // Send Email verification
    const verificationToken = generateEmailVerificationToken(email);
    // TODO: implement email sending service and send email
    await prisma.emailVerificationToken.create({
      data: { token: verificationToken, userId: newUser.id },
    });

    // Generate a JWT token for the user
    const token = jwt.sign({ userId: newUser.id }, SECRET_KEY);

    res.status(201).json({ token });
  } catch (error) {
    next(error);
  }
};

// Controller for user login with email and password
export const loginWithEmailPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if the password is correct
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate a JWT token for the user
    const token = jwt.sign({ userId: user.id }, SECRET_KEY);

    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
};

// Controller for user login with email and password
export const resendVerificationEmail = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user } = req;

    if (user.emailVerified) throw new Error('Email already verified!');

    // Max 3 verification emails
    const sentCount = await prisma.emailVerificationToken.count({
      distinct: ['token'],
      where: {
        userId: user.id,
      },
    });

    if (sentCount >= 3) {
      throw new Error(
        'You have reached the maximum email resend limit. Please contact support for help.',
      );
    }

    // Send Email verification
    const verificationToken = generateEmailVerificationToken(user.email);
    // TODO: implement email sending service and send email

    await prisma.emailVerificationToken.create({
      data: { token: verificationToken, userId: user.id },
    });

    res.status(200).json({ emailVerified: true });
  } catch (error) {
    next(error);
  }
};

// Controller for user login with email and password
export const verifyEmail = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user } = req;
    const { token } = req.query as { token: string };

    // Find and verify token
    const tokenVerified = await prisma.emailVerificationToken.update({
      data: { active: false },
      where: { token, active: true },
    });

    if (!tokenVerified) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Find and verify token
    await prisma.user.update({
      data: {
        emailVerified: true,
      },
      where: {
        id: user.id,
        emailVerified: false,
      },
    });

    res.status(200).json({ emailVerified: true });
  } catch (error) {
    next(error);
  }
};

export default {
  registerWithEmailPassword,
  loginWithEmailPassword,
  resendVerificationEmail,
  verifyEmail,
};
