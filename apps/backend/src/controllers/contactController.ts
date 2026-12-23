import Contact from '../models/Contact.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { Request, Response } from 'express';
import mailService from '../services/mailService.js';

// ── Public: submit contact form ───────────────────────────────────────────────
export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, message } = req.body;
  const contact = new Contact({ name, email, message });
  await contact.save();

  const recipient = process.env.RECIPIENT_EMAIL || 'tulmantamang9@gmail.com';

  try {
    await mailService.sendMail({
      to: recipient,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });
  } catch (err) {
    // Log mail error so misconfiguration is visible, while DB write still succeeds
    console.error('❌ Failed to send contact notification email:', err);
  }

  res.status(201).json({ id: contact._id });
});
