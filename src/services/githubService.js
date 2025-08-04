import axios from 'axios'

const GITHUB_API_BASE = 'https://api.github.com'

class GitHubService {
  constructor() {
    this.api = axios.create({
      baseURL: GITHUB_API_BASE,
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    })
  }

  async getUserRepos(username) {
    try {
      const response = await this.api.get(`/users/${username}/repos`, {
        params: {
          sort: 'updated',
          direction: 'desc',
          per_page: 10,
          type: 'owner'
        }
      })

      return response.data.map(repo => ({
        id: repo.id.toString(),
        name: repo.name,
        full_name: repo.full_name,
        description: repo.description,
        html_url: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        created_at: repo.created_at,
        updated_at: repo.updated_at,
        topics: repo.topics || []
      }))
    } catch (error) {
      console.error('Error fetching GitHub repos:', error)
      throw new Error('Failed to fetch GitHub repositories')
    }
  }

  async getUserProfile(username) {
    try {
      const response = await this.api.get(`/users/${username}`)
      return response.data
    } catch (error) {
      console.error('Error fetching GitHub profile:', error)
      throw new Error('Failed to fetch GitHub profile')
    }
  }

  async getRepoContents(username, repo, path = '') {
    try {
      const response = await this.api.get(`/repos/${username}/${repo}/contents/${path}`)
      return response.data
    } catch (error) {
      console.error('Error fetching repo contents:', error)
      throw new Error('Failed to fetch repository contents')
    }
  }

  async getRepoLanguages(username, repo) {
    try {
      const response = await this.api.get(`/repos/${username}/${repo}/languages`)
      return response.data
    } catch (error) {
      console.error('Error fetching repo languages:', error)
      throw new Error('Failed to fetch repository languages')
    }
  }
}

export const githubService = new GitHubService()
