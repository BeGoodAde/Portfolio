import { WebSocketServer, WebSocket } from 'ws';
import express from 'express';
import fetch from 'node-fetch';
import process from 'process';

// Create WebSocket server
const wss = new WebSocketServer({ port: 8080 });

// Store active connections
const connections = new Map();

// WebSocket connection handler
wss.on('connection', (ws, req) => {
  const connectionId = Date.now().toString();
  connections.set(connectionId, {
    ws,
    connectedAt: new Date(),
    userAgent: req.headers['user-agent']
  });

  console.log(`New WebSocket connection: ${connectionId}`);
  console.log(`Active connections: ${connections.size}`);

  // Send welcome message
  ws.send(JSON.stringify({
    type: 'system',
    message: 'Connected to live chat server',
    connectionId
  }));

  // Handle incoming messages
  ws.on('message', async (data) => {
    try {
      const message = JSON.parse(data);
      console.log('Received message:', message);

      // Broadcast message to all connected clients (including developer)
      const broadcastMessage = {
        ...message,
        connectionId,
        serverTimestamp: new Date().toISOString()
      };

      // Send to all connections
      connections.forEach((connection) => {
        if (connection.ws.readyState === WebSocket.OPEN) {
          connection.ws.send(JSON.stringify(broadcastMessage));
        }
      });

      // Send iOS notification if this is from a recruiter
      if (message.sender !== 'Adelaja') {
        await sendIOSNotification({
          title: `New message from ${message.sender}`,
          body: message.text,
          data: {
            chatId: connectionId,
            timestamp: message.timestamp
          }
        });
      }

    } catch (error) {
      console.error('Message handling error:', error);
    }
  });

  // Handle connection close
  ws.on('close', () => {
    connections.delete(connectionId);
    console.log(`Connection closed: ${connectionId}`);
    console.log(`Active connections: ${connections.size}`);
  });

  // Handle errors
  ws.on('error', (error) => {
    console.error(`WebSocket error for ${connectionId}:`, error);
    connections.delete(connectionId);
  });
});

// iOS notification function
async function sendIOSNotification(data) {
  try {
    // Send to your notification endpoint
    await fetch('http://localhost:3001/api/notifications/ios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });
  } catch (error) {
    console.error('Failed to send iOS notification:', error);
  }
}

// Express server for WebSocket management API
const app = express();
app.use(express.json());

// Get active connections
app.get('/api/chat/connections', (req, res) => {
  const connectionList = Array.from(connections.entries()).map(([id, conn]) => ({
    id,
    connectedAt: conn.connectedAt,
    userAgent: conn.userAgent
  }));
  
  res.json({
    totalConnections: connections.size,
    connections: connectionList
  });
});

// Send message to specific connection
app.post('/api/chat/send/:connectionId', (req, res) => {
  const { connectionId } = req.params;
  const { message } = req.body;
  
  const connection = connections.get(connectionId);
  if (connection && connection.ws.readyState === WebSocket.OPEN) {
    const messageData = {
      id: Date.now(),
      text: message,
      sender: 'Adelaja',
      timestamp: new Date().toISOString(),
      type: 'received'
    };
    
    connection.ws.send(JSON.stringify(messageData));
    res.json({ success: true, message: 'Message sent' });
  } else {
    res.status(404).json({ success: false, error: 'Connection not found' });
  }
});

// Broadcast message to all connections
app.post('/api/chat/broadcast', (req, res) => {
  const { message } = req.body;
  
  const messageData = {
    id: Date.now(),
    text: message,
    sender: 'Adelaja',
    timestamp: new Date().toISOString(),
    type: 'received'
  };
  
  let sentCount = 0;
  connections.forEach((connection) => {
    if (connection.ws.readyState === WebSocket.OPEN) {
      connection.ws.send(JSON.stringify(messageData));
      sentCount++;
    }
  });
  
  res.json({ 
    success: true, 
    message: `Message broadcast to ${sentCount} connections` 
  });
});

const PORT = process.env.WEBSOCKET_PORT || 3002;
app.listen(PORT, () => {
  console.log(`WebSocket management server running on port ${PORT}`);
});

console.log('WebSocket server started on port 8080');
console.log('Management API server started on port', PORT);

export { wss, app };
