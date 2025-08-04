import React, { createContext, useState, useCallback } from 'react'
import { githubService } from '../services/githubService'

export const ProjectContext = createContext()

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchGitHubRepos = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Replace 'yourusername' with your actual GitHub username
      const repos = await githubService.getUserRepos('yourusername')
      setProjects(repos)
    } catch (err) {
      console.error('Error fetching GitHub repos:', err)
      setError('Unable to load GitHub repositories. Showing local projects only.')
    } finally {
      setLoading(false)
    }
  }, [])

  const getProjectById = useCallback((id) => {
    return projects.find(project => project.id === id)
  }, [projects])

  const contextValue = {
    projects,
    loading,
    error,
    fetchGitHubRepos,
    getProjectById
  }

  return (
    <ProjectContext.Provider value={contextValue}>
      {children}
    </ProjectContext.Provider>
  )
}
