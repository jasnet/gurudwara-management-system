import { Router, Request, Response } from 'express';
import Event, { IEvent } from '../models/eventModel';

const router = Router();

// Get all events with optional filtering
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      category,
      isActive = 'true',
      startDate,
      endDate,
      limit = '10',
      page = '1'
    } = req.query;

    // Build filter object
    const filter: any = {};
    
    if (category) filter.category = category;
    if (isActive) filter.isActive = isActive === 'true';
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate as string);
      if (endDate) filter.date.$lte = new Date(endDate as string);
    }

    // Pagination
    const limitNum = parseInt(limit as string, 10);
    const pageNum = parseInt(page as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const events = await Event.find(filter)
      .sort({ date: 1 })
      .limit(limitNum)
      .skip(skip)
      .lean();

    const total = await Event.countDocuments(filter);

    res.json({
      events,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ message: 'Error fetching events', error: (error as Error).message });
  }
});

// Get upcoming events
router.get('/upcoming', async (req: Request, res: Response) => {
  try {
    const { limit = '5' } = req.query;
    const limitNum = parseInt(limit as string, 10);

    const events = await Event.find({
      date: { $gte: new Date() },
      isActive: true
    })
      .sort({ date: 1 })
      .limit(limitNum)
      .lean();

    res.json(events);
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    res.status(500).json({ message: 'Error fetching upcoming events', error: (error as Error).message });
  }
});

// Create a new event
router.post('/', async (req: Request, res: Response) => {
  try {
    const event = new Event(req.body);
    const savedEvent = await event.save();
    res.status(201).json({ message: 'Event created successfully', event: savedEvent });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(400).json({ message: 'Error creating event', error: (error as Error).message });
  }
});

// Get event by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const event = await Event.findById(req.params.id).lean();
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ message: 'Error fetching event', error: (error as Error).message });
  }
});

// Update event
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    res.json({ message: 'Event updated successfully', event });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(400).json({ message: 'Error updating event', error: (error as Error).message });
  }
});

// Delete event (soft delete by setting isActive to false)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ message: 'Error deleting event', error: (error as Error).message });
  }
});

export default router;
