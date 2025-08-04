import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002'

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  // Contact form submission
  async submitContact(contactData) {
    try {
      const response = await this.api.post('/api/contact', contactData)
      return response.data
    } catch (error) {
      console.error('Error submitting contact form:', error)
      throw new Error('Failed to submit contact form')
    }
  }

  // CV operations
  async uploadCV(formData) {
    try {
      const response = await this.api.post('/api/cv/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      return response.data
    } catch (error) {
      console.error('Error uploading CV:', error)
      throw new Error('Failed to upload CV')
    }
  }

  async getCVs() {
    try {
      const response = await this.api.get('/api/cv')
      return response.data
    } catch (error) {
      console.error('Error fetching CVs:', error)
      throw new Error('Failed to fetch CVs')
    }
  }

  // Projects operations
  async getProjects() {
    try {
      const response = await this.api.get('/api/projects')
      return response.data
    } catch (error) {
      console.error('Error fetching projects:', error)
      throw new Error('Failed to fetch projects')
    }
  }

  async createProject(projectData) {
    try {
      const response = await this.api.post('/api/projects', projectData)
      return response.data
    } catch (error) {
      console.error('Error creating project:', error)
      throw new Error('Failed to create project')
    }
  }

  // GitHub sync
  async syncGitHubRepos() {
    try {
      const response = await this.api.post('/api/github/sync')
      return response.data
    } catch (error) {
      console.error('Error syncing GitHub repos:', error)
      throw new Error('Failed to sync GitHub repositories')
    }
  }

  async getGitHubRepos() {
    try {
      const response = await this.api.get('/api/github/repos')
      return response.data
    } catch (error) {
      console.error('Error fetching GitHub repos:', error)
      throw new Error('Failed to fetch GitHub repositories')
    }
  }
}

export default new ApiService()
