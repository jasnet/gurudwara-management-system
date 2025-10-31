import { Router, Request, Response } from 'express';
import Admin, { IAdmin } from '../models/adminModel';
import jwt from 'jsonwebtoken';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Admin login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Find admin by username or email
    const admin = await Admin.findOne({
      $or: [
        { username: username },
        { email: username }
      ],
      isActive: true
    });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: admin._id, 
        username: admin.username, 
        role: admin.role 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
        lastLogin: admin.lastLogin
      }
    });
  } catch (error) {
    console.error('Error during admin login:', error);
    res.status(500).json({ message: 'Error during login', error: (error as Error).message });
  }
});

// Create new admin (requires authentication)
router.post('/create', async (req: Request, res: Response) => {
  try {
    const { username, email, password, role = 'moderator' } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [
        { username: username },
        { email: email }
      ]
    });

    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin with this username or email already exists' });
    }

    const admin = new Admin({
      username,
      email,
      password,
      role
    });

    const savedAdmin = await admin.save();

    res.status(201).json({
      message: 'Admin created successfully',
      admin: {
        id: savedAdmin._id,
        username: savedAdmin.username,
        email: savedAdmin.email,
        role: savedAdmin.role,
        createdAt: savedAdmin.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(400).json({ message: 'Error creating admin', error: (error as Error).message });
  }
});

// Get admin profile (requires authentication)
router.get('/profile', async (req: Request, res: Response) => {
  try {
    // This would typically require authentication middleware
    // For now, returning a mock response
    res.json({
      message: 'Admin profile endpoint',
      note: 'This endpoint requires authentication middleware'
    });
  } catch (error) {
    console.error('Error fetching admin profile:', error);
    res.status(500).json({ message: 'Error fetching profile', error: (error as Error).message });
  }
});

// Get all admins (requires authentication and admin role)
router.get('/', async (req: Request, res: Response) => {
  try {
    const admins = await Admin.find({}, { password: 0 })
      .sort({ createdAt: -1 })
      .lean();

    res.json(admins);
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({ message: 'Error fetching admins', error: (error as Error).message });
  }
});

// Update admin
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { username, email, role, isActive } = req.body;
    const updateData: any = {};

    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    if (isActive !== undefined) updateData.isActive = isActive;

    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    res.json({ message: 'Admin updated successfully', admin });
  } catch (error) {
    console.error('Error updating admin:', error);
    res.status(400).json({ message: 'Error updating admin', error: (error as Error).message });
  }
});

// Delete admin
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    res.json({ message: 'Admin deactivated successfully' });
  } catch (error) {
    console.error('Error deactivating admin:', error);
    res.status(500).json({ message: 'Error deactivating admin', error: (error as Error).message });
  }
});

export default router;
