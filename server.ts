import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

dotenv.config();

// Helpers for ES modules path resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = process.env.PORT || 3000;

  // Middleware for parsing JSON with a limit to handle base64 files (up to 15MB)
  app.use(express.json({ limit: '15mb' }));

  // Helper to send emails
  const sendEmail = async (options: {
    subject: string;
    html: string;
    text: string;
    attachments?: Array<{ filename: string; content: string; encoding: string }>;
  }) => {
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const portNum = parseInt(process.env.SMTP_PORT || '587', 10);
    const user = process.env.SMTP_USER || 'globalvisaconsultancy96@gmail.com';
    const pass = process.env.SMTP_PASS || '';
    const contactEmail = process.env.CONTACT_EMAIL || 'globalvisaconsultancy96@gmail.com';

    console.log(`[Email Attempt] Subject: "${options.subject}"`);
    console.log(`[Email Config] User: ${user}, Host: ${host}:${portNum}`);

    // If password is not provided, fall back to console logging
    if (!pass) {
      console.warn('⚠️ SMTP_PASS is not configured in .env. Falling back to console log.');
      console.log('--- EMAIL CONTENT START ---');
      console.log(`To: ${contactEmail}`);
      console.log(`Subject: ${options.subject}`);
      console.log(`Body (Text): \n${options.text}`);
      if (options.attachments && options.attachments.length > 0) {
        console.log(`Attachments: ${options.attachments.map(a => a.filename).join(', ')}`);
      }
      console.log('--- EMAIL CONTENT END ---');
      return { success: true, loggedToConsole: true };
    }

    // SMTP Transporter setup
    const transporter = nodemailer.createTransport({
      host,
      port: portNum,
      secure: portNum === 465, // true for 465, false for other ports
      auth: {
        user,
        pass,
      },
    });

    // Send mail
    const info = await transporter.sendMail({
      from: `"${user.split('@')[0]} Website" <${user}>`,
      to: contactEmail,
      subject: options.subject,
      text: options.text,
      html: options.html,
      attachments: options.attachments,
    });

    console.log(`Message sent: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  };

  // Endpoint 1: Send Consultation Request
  app.post('/api/send-consultation', async (req, res) => {
    try {
      const { name, email, phoneCode, phone, visaType, message } = req.body;

      if (!name || !email || !phone || !visaType) {
        res.status(400).json({ error: 'Please provide all required fields.' });
        return;
      }

      const referenceNum = 'GVC-' + Math.floor(100000 + Math.random() * 900000);

      const text = `
New Free Consultation Request Received!
---------------------------------------
Reference Number: ${referenceNum}
Full Name: ${name}
Email: ${email}
Phone Number: ${phoneCode} ${phone}
Desired Visa Type: ${visaType}
Message: ${message || 'No message provided.'}
      `;

      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #002244; border-radius: 8px; color: #002244;">
          <h2 style="color: #002244; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-bottom: 20px;">
            New Consultation Inquiry
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; width: 35%;">Reference Number:</td>
              <td style="padding: 10px; color: #D4AF37; font-family: monospace; font-size: 16px; font-weight: bold;">${referenceNum}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Full Name:</td>
              <td style="padding: 10px;">${name}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold;">Email:</td>
              <td style="padding: 10px;"><a href="mailto:${email}" style="color: #002244;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Phone Number:</td>
              <td style="padding: 10px;">${phoneCode} ${phone}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold;">Visa Category:</td>
              <td style="padding: 10px; font-weight: bold;">${visaType}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; vertical-align: top;">Message:</td>
              <td style="padding: 10px; white-space: pre-wrap; line-height: 1.5;">${message || 'No additional details.'}</td>
            </tr>
          </table>
          <p style="font-size: 11px; color: #64748b; margin-top: 30px; border-t: 1px solid #e2e8f0; padding-top: 10px; text-align: center;">
            This email was automatically generated from your Global Visa Consultancy website.
          </p>
        </div>
      `;

      const result = await sendEmail({
        subject: `[Consultation] ${name} - ${visaType}`,
        text,
        html,
      });

      res.status(200).json({ success: true, referenceNum, ...result });
    } catch (error: any) {
      console.error('Error sending consultation email:', error);
      res.status(500).json({ error: error.message || 'Internal server error.' });
    }
  });

  // Endpoint 2: CV / Resume Application Submission
  app.post('/api/send-cv', async (req, res) => {
    try {
      const { name, email, sector, cvFile } = req.body;

      if (!name || !email || !cvFile || !cvFile.data || !cvFile.name) {
        res.status(400).json({ error: 'Missing required application data.' });
        return;
      }

      const text = `
New Candidate CV Application!
----------------------------
Full Name: ${name}
Email: ${email}
Visa / Job Sector: ${sector || 'Not specified'}
Uploaded File: ${cvFile.name}
      `;

      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #002244; border-radius: 8px; color: #002244;">
          <h2 style="color: #002244; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-bottom: 20px;">
            Candidate Application Received
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold; width: 30%;">Full Name:</td>
              <td style="padding: 10px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Email:</td>
              <td style="padding: 10px;"><a href="mailto:${email}" style="color: #002244;">${email}</a></td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 10px; font-weight: bold;">Preferred Sector:</td>
              <td style="padding: 10px; font-weight: bold;">${sector || 'General Sponsorship'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Resume Filename:</td>
              <td style="padding: 10px; font-family: monospace;">${cvFile.name}</td>
            </tr>
          </table>
          <p style="font-size: 12px; color: #475569; margin-top: 20px;">
            The candidate's resume/CV file is attached to this email.
          </p>
        </div>
      `;

      // Extract the base64 content
      // cvFile.data is in the format "data:application/pdf;base64,JVBER..."
      const commaIndex = cvFile.data.indexOf(',');
      const base64Content = commaIndex !== -1 ? cvFile.data.substring(commaIndex + 1) : cvFile.data;

      const attachments = [
        {
          filename: cvFile.name,
          content: base64Content,
          encoding: 'base64',
        },
      ];

      const result = await sendEmail({
        subject: `[Job Application] ${name} (${sector || 'General'})`,
        text,
        html,
        attachments,
      });

      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      console.error('Error sending CV application email:', error);
      res.status(500).json({ error: error.message || 'Internal server error.' });
    }
  });

  // Endpoint 3: Subscribe to Newsletter
  app.post('/api/subscribe', async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        res.status(400).json({ error: 'Email address is required.' });
        return;
      }

      const text = `
New Newsletter Subscription Request!
------------------------------------
Subscriber Email: ${email}
      `;

      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #002244; border-radius: 8px; color: #002244;">
          <h3 style="color: #002244; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
            New Newsletter Subscriber
          </h3>
          <p style="margin-top: 15px;">
            A visitor has requested to subscribe to your newsletter.
          </p>
          <p style="font-size: 16px; font-weight: bold; background-color: #f8fafc; padding: 15px; border-radius: 4px; text-align: center; border: 1px solid #e2e8f0;">
            <a href="mailto:${email}" style="color: #002244; text-decoration: none;">${email}</a>
          </p>
        </div>
      `;

      const result = await sendEmail({
        subject: `[Newsletter] New Subscription: ${email}`,
        text,
        html,
      });

      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      console.error('Error in newsletter subscription:', error);
      res.status(500).json({ error: error.message || 'Internal server error.' });
    }
  });

  // Endpoint 4: Send Eligibility Assessment Score
  app.post('/api/send-assessment', async (req, res) => {
    try {
      const { applicantInfo, wizardData, evaluation } = req.body;

      if (!applicantInfo || !applicantInfo.name || !applicantInfo.email || !applicantInfo.phone) {
        res.status(400).json({ error: 'Missing applicant contact information.' });
        return;
      }

      const text = `
New Visa Eligibility Calculator Report!
---------------------------------------
APPLICANT INFORMATION:
Name: ${applicantInfo.name}
Email: ${applicantInfo.email}
Phone (WhatsApp): ${applicantInfo.phone}

WIZARD RESPONSES:
Age Bracket: ${wizardData.age || 'N/A'}
Highest Qualification: ${wizardData.qualification || 'N/A'}
Target Country: ${wizardData.country || 'N/A'}
Immigration Stream: ${wizardData.stream || 'N/A'}
English/Language Proficiency: ${wizardData.languageScore || 'N/A'}
Work Experience: ${wizardData.experience || 'N/A'}

EVALUATION RESULTS:
Calculated Score: ${evaluation?.score || 0}/100
Status: ${evaluation?.status || 'N/A'}
Guidance Message: ${evaluation?.message || 'N/A'}
Details: ${evaluation?.detail || 'N/A'}
      `;

      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #002244; border-radius: 8px; color: #002244;">
          <h2 style="color: #002244; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-bottom: 20px;">
            Visa Eligibility Calculator Report
          </h2>
          
          <h3 style="color: #002244; margin-top: 20px; font-size: 14px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">
            Applicant Details
          </h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 35%;">Name:</td>
              <td style="padding: 6px 0;">${applicantInfo.name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Email:</td>
              <td style="padding: 6px 0;"><a href="mailto:${applicantInfo.email}" style="color: #002244;">${applicantInfo.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Phone (WhatsApp):</td>
              <td style="padding: 6px 0;">${applicantInfo.phone}</td>
            </tr>
          </table>

          <h3 style="color: #002244; margin-top: 20px; font-size: 14px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">
            Wizard Answers
          </h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 6px 10px; font-weight: bold; width: 35%;">Age Bracket:</td>
              <td style="padding: 6px 10px;">${wizardData.age || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 10px; font-weight: bold;">Education:</td>
              <td style="padding: 6px 10px;">${wizardData.qualification || 'N/A'}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 6px 10px; font-weight: bold;">Target Country:</td>
              <td style="padding: 6px 10px; font-weight: bold; color: #D4AF37;">${wizardData.country || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 10px; font-weight: bold;">Stream:</td>
              <td style="padding: 6px 10px;">${wizardData.stream || 'N/A'}</td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 6px 10px; font-weight: bold;">Language Score:</td>
              <td style="padding: 6px 10px;">${wizardData.languageScore || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 10px; font-weight: bold;">Work Experience:</td>
              <td style="padding: 6px 10px;">${wizardData.experience || 'N/A'}</td>
            </tr>
          </table>

          <h3 style="color: #002244; margin-top: 20px; font-size: 14px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">
            Evaluation Results
          </h3>
          <div style="background-color: #f8fafc; border: 1px solid #D4AF37; padding: 15px; border-radius: 6px; margin-top: 10px;">
            <div style="font-size: 18px; font-weight: bold; color: #002244;">
              Score: <span style="color: #D4AF37; font-size: 22px;">${evaluation?.score || 0}</span> / 100
            </div>
            <div style="margin-top: 8px; font-weight: bold; font-size: 13px;">
              Status: ${evaluation?.status || 'N/A'}
            </div>
            <div style="margin-top: 8px; font-size: 12px; line-height: 1.4; color: #475569;">
              ${evaluation?.message || ''}
            </div>
            <div style="margin-top: 5px; font-size: 11px; color: #64748b; font-style: italic;">
              ${evaluation?.detail || ''}
            </div>
          </div>
        </div>
      `;

      const result = await sendEmail({
        subject: `[Assessment Score] ${applicantInfo.name} (${evaluation?.score || 0}/100)`,
        text,
        html,
      });

      res.status(200).json({ success: true, ...result });
    } catch (error: any) {
      console.error('Error sending assessment email:', error);
      res.status(500).json({ error: error.message || 'Internal server error.' });
    }
  });

  // Serve Frontend depending on environment
  if (!isProd) {
    console.log('Running server in Development mode with Vite middleware.');
    // Create Vite server in middleware mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    // Use vite's connect instance as middleware
    app.use(vite.middlewares);
  } else {
    console.log('Running server in Production mode serving static dist.');
    // Serve static files from the dist folder
    app.use(express.static(path.resolve(__dirname, 'dist')));
    // Return index.html for all other requests (React client-side routing)
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
