// Test script to verify frontend-backend integration
import apiService from '../src/services/apiService.js'

async function testConnection() {
  console.log('Testing API connection...')
  
  try {
    // Test contact form submission
    const contactData = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Integration Test',
      message: 'This is a test message to verify the frontend-backend integration is working properly.'
    }
    
    console.log('Submitting test contact form...')
    const result = await apiService.submitContact(contactData)
    console.log('✅ Contact form test successful:', result)
    
  } catch (error) {
    console.log('❌ Contact form test failed:', error.message)
  }
  
  try {
    // Test fetching projects
    console.log('Fetching projects...')
    const projects = await apiService.getProjects()
    console.log('✅ Projects fetch successful:', projects)
    
  } catch (error) {
    console.log('❌ Projects fetch failed:', error.message)
  }
}

// Run the test
testConnection()
