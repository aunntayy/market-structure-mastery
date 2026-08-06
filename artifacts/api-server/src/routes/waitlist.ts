import { Router, type IRouter } from 'express';
import type { ApplicationRecord } from '../applicantsStore';
import { sendApplicationApprovedEmail, sendApplicationUnderReviewEmail } from '../emailService';
import { applicantsStore } from '../applicantsStore';

const router: IRouter = Router();

function isAdmin(req: any) {
  return req.headers['x-admin-secret'] === process.env.ADMIN_SECRET || req.headers['x-admin-secret'] === 'dev-admin-secret';
}

router.post('/waitlist', async (req, res) => {
  try {
    const { name, email } = req.body ?? {};
    const tradingExperience = typeof req.body?.tradingExperience === 'string'
      ? req.body.tradingExperience.trim()
      : typeof req.body?.experience === 'string'
        ? req.body.experience.trim()
        : '';
    const goals = typeof req.body?.goals === 'string' ? req.body.goals.trim() : '';
    const challenges = typeof req.body?.challenges === 'string' ? req.body.challenges.trim() : '';
    const whyJoin = typeof req.body?.whyJoin === 'string'
      ? req.body.whyJoin.trim()
      : typeof req.body?.notes === 'string'
        ? req.body.notes.trim()
        : '';

    if (!name || typeof name !== 'string' || !email || typeof email !== 'string') {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }

    const payload: ApplicationRecord = {
      name: name.trim(),
      email: email.trim(),
      tradingExperience,
      goals,
      challenges,
      whyJoin,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };

    await applicantsStore.set(email.trim().toLowerCase(), payload);

    await sendApplicationUnderReviewEmail({
      toEmail: payload.email,
      customerName: payload.name,
    });

    res.json({
      ok: true,
      message: 'Your application has been received and added to our waitlist. We will review it shortly and email you with the next step.',
      data: payload,
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to submit application' });
  }
});

router.get('/waitlist/status', async (req, res) => {
  try {
    const email = typeof req.query?.email === 'string' ? req.query.email.trim() : '';
    if (!email) {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    const key = email.toLowerCase();
    const application = await applicantsStore.get(key);
    if (!application) {
      res.json({ found: false, status: 'not_found' });
      return;
    }

    res.json({ found: true, status: application.status || 'pending' });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to look up application status' });
  }
});

router.get('/waitlist/admin/applications', async (req, res) => {
  try {
    if (!isAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const list = await applicantsStore.getAll();
    res.json({ applications: list });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to list applications' });
  }
});

router.post('/waitlist/admin/approve', async (req, res) => {
  try {
    if (!isAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { email } = req.body ?? {};
    if (!email || typeof email !== 'string') {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    const key = email.trim().toLowerCase();
    const application = await applicantsStore.get(key);
    if (!application) {
      res.status(404).json({ error: 'Application not found' });
      return;
    }

    application.status = 'approved';
    application.approvedAt = new Date().toISOString();
    application.approvedBy = req.body?.approvedBy || 'admin';
    await applicantsStore.set(key, application);

    await sendApplicationApprovedEmail({
      toEmail: application.email,
      customerName: application.name,
    });

    res.json({ ok: true, application });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to approve application' });
  }
});

export default router;
