import crypto from 'crypto';

export function generateOTP(length: number): string {
  const characters = '0123456789'; // You can include other characters if needed
  let otp = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    otp += characters[randomIndex];
  }

  return otp;
}

export function generateEmailVerificationToken(email) {
  const secret = process.env.EMAIL_VERIFICATION_SECRET || process.env.SECRET_KEY;
  if (!secret) {
    throw new Error('EMAIL_VERIFICATION_SECRET or SECRET_KEY environment variable is required');
  }
  const token = crypto.createHmac('sha256', secret).update(email).digest('hex');

  return token;
}
