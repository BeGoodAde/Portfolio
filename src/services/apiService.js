// API Service for CV Portfolio
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // GET request
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  // Health check
  async healthCheck() {
    try {
      return await this.get('/health');
    } catch (error) {
      console.error('Backend health check failed:', error);
      return { status: 'error', message: 'Backend unavailable' };
    }
  }

  // Projects API
  async getProjects() {
    return this.get('/projects');
  }

  async getProject(id) {
    return this.get(`/projects/${id}`);
  }

  // Contact API
  async sendContactMessage(messageData) {
    return this.post('/contact', messageData);
  }

  // GitHub API
  async getGitHubStats() {
    return this.get('/github/stats');
  }

  async getGitHubRepos() {
    return this.get('/github/repositories');
  }

  // CV API
  async getCVData() {
    return this.get('/cv');
  }

  // Notifications API
  async sendIOSNotification(notificationData) {
    return this.post('/notifications/ios', notificationData);
  }

  async notifyChatStarted(chatData) {
    return this.post('/notifications/chat-started', chatData);
  }

  // WebSocket connection helper
  connectWebSocket(messageHandler, errorHandler) {
    const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8080';
    
    try {
      const ws = new WebSocket(WS_URL);
      
      ws.onopen = () => {
        console.log('WebSocket connected to:', WS_URL);
      };
      
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          messageHandler(data);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };
      
      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        if (errorHandler) errorHandler(error);
      };
      
      ws.onclose = (event) => {
        console.log('WebSocket disconnected:', event.code, event.reason);
      };
      
      return ws;
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      if (errorHandler) errorHandler(error);
      return null;
    }
  }
}

// CV Management API
export const cvApi = {
  // Get CV data
  getCVData: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cv`);
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching CV data:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete CV file
  deleteCVFile: async (filename) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cv/file/${filename}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error deleting CV file:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete profile image
  deleteProfileImage: async (filename) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cv/image/${filename}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error deleting profile image:', error);
      return { success: false, error: error.message };
    }
  },

  // Clear all CV data
  clearAllCVData: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cv/all`, {
        method: 'DELETE'
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error clearing CV data:', error);
      return { success: false, error: error.message };
    }
  },

  // Upload profile image
  uploadProfileImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('profileImage', file);

      const response = await fetch(`${API_BASE_URL}/cv/upload/image`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error uploading profile image:', error);
      return { success: false, error: error.message };
    }
  },

  // Upload CV file
  uploadCVFile: async (file) => {
    try {
      const formData = new FormData();
      formData.append('cvFile', file);

      const response = await fetch(`${API_BASE_URL}/cv/upload/cv`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error uploading CV file:', error);
      return { success: false, error: error.message };
    }
  }
};

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
