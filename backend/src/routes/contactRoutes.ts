import { Router, Request, Response } from 'express';
import Contact, { IContact } from '../models/contactModel';

const router = Router();

// Get all contact messages
router.get('/', async (req: Request, res: Response) => {
  try {
    const { isRead, limit = '20', page = '1' } = req.query;
    
    const filter: any = {};
    if (isRead !== undefined) filter.isRead = isRead === 'true';
    
    const limitNum = parseInt(limit as string, 10);
    const pageNum = parseInt(page as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip)
      .lean();

    const total = await Contact.countDocuments(filter);

    res.json({
      contacts,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ message: 'Error fetching contacts', error: (error as Error).message });
  }
});

// Create a new contact message
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Name, email, subject, and message are required' });
    }

    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message
    });

    const savedContact = await contact.save();
    res.status(201).json({ 
      message: 'Contact message sent successfully', 
      contact: { 
        id: savedContact._id,
        name: savedContact.name,
        subject: savedContact.subject,
        createdAt: savedContact.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(400).json({ message: 'Error sending contact message', error: (error as Error).message });
  }
});

// Get contact message by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact message not found' });
    }
    res.json(contact);
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ message: 'Error fetching contact message', error: (error as Error).message });
  }
});

// Mark contact message as read
router.patch('/:id/read', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { 
        isRead: true,
        respondedAt: new Date()
      },
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({ message: 'Contact message not found' });
    }
    
    res.json({ message: 'Contact message marked as read', contact });
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ message: 'Error updating contact message', error: (error as Error).message });
  }
});

// Delete contact message
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact message not found' });
    }
    res.json({ message: 'Contact message deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ message: 'Error deleting contact message', error: (error as Error).message });
  }
});

export default router;
