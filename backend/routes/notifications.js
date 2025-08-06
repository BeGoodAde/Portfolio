import express from 'express';
import apn from '@parse/node-apn';
import nodemailer from 'nodemailer';
import process from 'process';
const router = express.Router();

// iOS Push Notification Configuration
let apnProvider = null;

// Only initialize APN if credentials are provided
if (process.env.APN_KEY_ID && process.env.APN_TEAM_ID && process.env.APN_KEY_PATH) {
  const apnOptions = {
    token: {
      key: process.env.APN_KEY_PATH, // Path to your .p8 key file
      keyId: process.env.APN_KEY_ID, // Your Key ID
      teamId: process.env.APN_TEAM_ID // Your Team ID
    },
    production: process.env.NODE_ENV === 'production' // Use sandbox for development
  };
  
  try {
    apnProvider = new apn.Provider(apnOptions);
    console.log('APN Provider initialized successfully');
  } catch (error) {
    console.warn('Failed to initialize APN Provider:', error.message);
  }
} else {
  console.warn('APN credentials not provided - iOS notifications will be disabled');
}

// Your iOS device token (you'll need to get this from your iOS app)
const DEVICE_TOKEN = process.env.IOS_DEVICE_TOKEN;

// Send iOS notification
router.post('/ios', async (req, res) => {
  try {
    // Check if APN is configured
    if (!apnProvider) {
      return res.status(503).json({ 
        success: false, 
        error: 'iOS notifications are not configured. Please set APN credentials.',
        message: 'Demo mode - iOS notifications require Apple Developer credentials'
      });
    }

    if (!DEVICE_TOKEN) {
      return res.status(400).json({ 
        success: false, 
        error: 'iOS device token not configured',
        message: 'Device token is required for push notifications'
      });
    }

    const { title, body, badge, sound, data } = req.body;

    const notification = new apn.Notification({
      alert: {
        title: title,
        body: body
      },
      topic: process.env.IOS_BUNDLE_ID, // Your app's bundle identifier
      badge: badge || 1,
      sound: sound || 'default',
      payload: data || {}
    });

    // Send notification to your iOS device
    const result = await apnProvider.send(notification, DEVICE_TOKEN);
    
    if (result.sent.length > 0) {
      console.log('iOS notification sent successfully:', result.sent);
      res.json({ success: true, message: 'Notification sent' });
    } else {
      console.log('Failed to send iOS notification:', result.failed);
      res.status(500).json({ success: false, error: 'Failed to send notification' });
    }
  } catch (error) {
    console.error('iOS notification error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Send email notification when chat starts
router.post('/chat-started', async (req, res) => {
  try {
    const { recruiterInfo, timestamp } = req.body;
    
    // Send email notification
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'bolarinwalaja@gmail.com',
      subject: `New Live Chat Started - ${recruiterInfo.name}`,
      html: `
        <h3>New Live Chat Session Started</h3>
        <p><strong>Recruiter:</strong> ${recruiterInfo.name}</p>
        <p><strong>Company:</strong> ${recruiterInfo.company || 'Not provided'}</p>
        <p><strong>Email:</strong> ${recruiterInfo.email}</p>
        <p><strong>Time:</strong> ${new Date(timestamp).toLocaleString()}</p>
        <br>
        <p>A recruiter has started a live chat session on your portfolio. Please check your chat interface to respond.</p>
      `
    };

    await transporter.sendMail(mailOptions);
    
    // Also send iOS notification about new chat
    if (DEVICE_TOKEN) {
      const notification = new apn.Notification({
        alert: {
          title: 'New Live Chat Started',
          body: `${recruiterInfo.name} from ${recruiterInfo.company || 'a company'} started a chat`
        },
        topic: process.env.IOS_BUNDLE_ID,
        badge: 1,
        sound: 'default',
        payload: {
          type: 'chat_started',
          recruiterInfo
        }
      });

      await apnProvider.send(notification, DEVICE_TOKEN);
    }

    res.json({ success: true, message: 'Notifications sent' });
  } catch (error) {
    console.error('Chat started notification error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
