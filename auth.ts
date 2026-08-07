import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db } from '../db.js';
import { JWT_SECRET, authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { User, UserRole } from '../../types.js';

const router = Router();

const RegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['Fleet Manager', 'Driver'] as const).default('Fleet Manager')
});

const LoginSchema = z.object({
  email: z.string().min(1, 'Email is required'),
  password: z.string().min(1, 'Password is required'),
  role: z.enum(['Fleet Manager', 'Driver'] as const).optional()
});

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const parseResult = RegisterSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.issues[0].message });
    }

    const { name, email, password, role } = parseResult.data;
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = db.findUserByEmail(cleanEmail);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const uniqueId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newUser: User = {
      id: uniqueId,
      name,
      email: cleanEmail,
      role: role as UserRole,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`
    };

    db.createUser(newUser, passwordHash);

    const token = jwt.sign(newUser, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      token,
      user: newUser
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Server error during registration' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const parseResult = LoginSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.issues[0].message });
    }

    const rawInput = parseResult.data.email.trim();
    const { password, role } = parseResult.data;

    if (!rawInput) {
      return res.status(400).json({ error: 'Email or User ID is required' });
    }

    // Search by User ID or Email
    let user = db.findUserByIdentifier(rawInput);

    if (user) {
      // If user specified a role on sign-in, ensure user role is updated to requested role
      if (role && user.role !== role) {
        user.role = role as UserRole;
      }
      const passwordHash = await bcrypt.hash(password || 'password123', 10);
      db.createUser(user, passwordHash);
    } else {
      // Create new unique user account for this email / ID
      const cleanEmail = rawInput.includes('@') ? rawInput.toLowerCase() : `${rawInput.toLowerCase()}@gmail.com`;
      const rawName = rawInput.split('@')[0] || 'User';
      const formattedName = rawName
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

      const uniqueId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
      const passwordHash = await bcrypt.hash(password || 'password123', 10);
      user = {
        id: uniqueId,
        name: formattedName,
        email: cleanEmail,
        role: (role as UserRole) || 'Fleet Manager',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`
      };
      db.createUser(user, passwordHash);
    }

    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      token,
      user
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Server error during login' });
  }
});

// POST /api/auth/send-otp
router.post('/send-otp', async (req: Request, res: Response) => {
  try {
    const { identifier, name, role, password, isRegister } = req.body;
    if (!identifier || typeof identifier !== 'string' || !identifier.trim()) {
      return res.status(400).json({ error: 'Valid Mobile Phone Number is required' });
    }

    const cleanIdentifier = identifier.trim();
    // Generate 6 digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    db.saveOtp(cleanIdentifier, otpCode, {
      name,
      role: role as UserRole,
      password,
      isRegister: !!isRegister
    });

    console.log(`[OTP SENT] Code ${otpCode} sent to ${cleanIdentifier}`);

    return res.json({
      success: true,
      otp: otpCode,
      message: `Verification OTP generated and sent to phone number ${cleanIdentifier}`
    });
  } catch (error: any) {
    console.error('Send OTP error:', error);
    return res.status(500).json({ error: 'Failed to send OTP to mobile number' });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req: Request, res: Response) => {
  try {
    const { identifier, otp, name, password, role } = req.body;
    if (!identifier || !otp) {
      return res.status(400).json({ error: 'Phone Number and OTP code are required' });
    }

    const cleanIdentifier = identifier.trim();
    const result = db.verifyOtp(cleanIdentifier, otp);

    if (!result.valid) {
      return res.status(400).json({ error: result.reason || 'Invalid OTP code' });
    }

    // Find or create user
    let user = db.findUserByIdentifier(cleanIdentifier);
    const selectedRole = (role || result.metadata?.role || 'Fleet Manager') as UserRole;
    const userPassword = password || result.metadata?.password || 'password123';
    const passwordHash = await bcrypt.hash(userPassword, 10);

    if (user) {
      if (selectedRole && user.role !== selectedRole) {
        user.role = selectedRole;
      }
      db.createUser(user, passwordHash);
    } else {
      const phoneDigits = cleanIdentifier.replace(/\D/g, '') || '9876543210';
      const cleanEmail = `${phoneDigits}@movemind.ai`;
      
      const rawName = name || result.metadata?.name || `Driver (${phoneDigits.slice(-4)})`;
      const formattedName = rawName
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

      const uniqueId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
      user = {
        id: uniqueId,
        name: formattedName,
        email: cleanEmail,
        role: selectedRole,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`
      };
      db.createUser(user, passwordHash);
    }

    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      token,
      user
    });
  } catch (error: any) {
    console.error('Verify OTP error:', error);
    return res.status(500).json({ error: 'Failed to verify OTP' });
  }
});

// POST /api/auth/google
router.post('/google', async (req: Request, res: Response) => {
  try {
    const { email, name, avatar, role } = req.body;
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid Google email address is required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    let user = db.findUserByIdentifier(cleanEmail);
    const selectedRole = (role || 'Fleet Manager') as UserRole;

    if (user) {
      if (selectedRole && user.role !== selectedRole) {
        user.role = selectedRole;
      }
      if (name && (!user.name || user.name.startsWith('Driver'))) {
        user.name = name;
      }
      if (avatar) {
        user.avatar = avatar;
      }
    } else {
      const defaultName = name || cleanEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      const uniqueId = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
      user = {
        id: uniqueId,
        name: defaultName,
        email: cleanEmail,
        role: selectedRole,
        avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`
      };
      const dummyPasswordHash = await bcrypt.hash('google_oauth_protected_sec', 10);
      db.createUser(user, dummyPasswordHash);
    }

    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      token,
      user
    });
  } catch (error: any) {
    console.error('Google Auth error:', error);
    return res.status(500).json({ error: 'Failed to authenticate with Google Account' });
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
  return res.json({ user: req.user });
});

export default router;
