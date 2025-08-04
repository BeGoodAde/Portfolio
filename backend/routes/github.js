const express = require('express')
const axios = require('axios')

const router = express.Router()

const GITHUB_API_BASE = 'https://api.github.com'

// GitHub API configuration
const githubApi = axios.create({
  baseURL: GITHUB_API_BASE,
  headers: {
    'Accept': 'application/vnd.github.v3+json',
    ...(process.env.GITHUB_TOKEN && {
      'Authorization': `token ${process.env.GITHUB_TOKEN}`
    })
  }
})

// GET /api/github/repos/:username - Get user repositories
router.get('/repos/:username', async (req, res) => {
  try {
    const { username } = req.params
    const { page = 1, per_page = 10, sort = 'updated', type = 'owner' } = req.query

    const response = await githubApi.get(`/users/${username}/repos`, {
      params: {
        page,
        per_page,
        sort,
        direction: 'desc',
        type
      }
    })

    const repos = response.data.map(repo => ({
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
      topics: repo.topics || [],
      size: repo.size,
      default_branch: repo.default_branch,
      private: repo.private
    }))

    res.json({
      success: true,
      data: repos,
      pagination: {
        page: parseInt(page),
        per_page: parseInt(per_page),
        total: response.headers['x-ratelimit-remaining'] ? parseInt(response.headers['x-ratelimit-remaining']) : null
      }
    })
  } catch (error) {
    console.error('Error fetching GitHub repos:', error.response?.data || error.message)
    
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'GitHub user not found'
      })
    }

    if (error.response?.status === 403) {
      return res.status(403).json({
        success: false,
        message: 'GitHub API rate limit exceeded'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch GitHub repositories'
    })
  }
})

// GET /api/github/profile/:username - Get user profile
router.get('/profile/:username', async (req, res) => {
  try {
    const { username } = req.params

    const response = await githubApi.get(`/users/${username}`)

    const profile = {
      id: response.data.id,
      login: response.data.login,
      name: response.data.name,
      avatar_url: response.data.avatar_url,
      bio: response.data.bio,
      company: response.data.company,
      location: response.data.location,
      email: response.data.email,
      blog: response.data.blog,
      twitter_username: response.data.twitter_username,
      public_repos: response.data.public_repos,
      public_gists: response.data.public_gists,
      followers: response.data.followers,
      following: response.data.following,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at
    }

    res.json({
      success: true,
      data: profile
    })
  } catch (error) {
    console.error('Error fetching GitHub profile:', error.response?.data || error.message)
    
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'GitHub user not found'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch GitHub profile'
    })
  }
})

// GET /api/github/repo/:username/:repo - Get single repository details
router.get('/repo/:username/:repo', async (req, res) => {
  try {
    const { username, repo } = req.params

    const [repoResponse, languagesResponse] = await Promise.all([
      githubApi.get(`/repos/${username}/${repo}`),
      githubApi.get(`/repos/${username}/${repo}/languages`).catch(() => ({ data: {} }))
    ])

    const repoData = repoResponse.data

    const repository = {
      id: repoData.id.toString(),
      name: repoData.name,
      full_name: repoData.full_name,
      description: repoData.description,
      html_url: repoData.html_url,
      homepage: repoData.homepage,
      language: repoData.language,
      languages: languagesResponse.data,
      stargazers_count: repoData.stargazers_count,
      forks_count: repoData.forks_count,
      watchers_count: repoData.watchers_count,
      open_issues_count: repoData.open_issues_count,
      created_at: repoData.created_at,
      updated_at: repoData.updated_at,
      pushed_at: repoData.pushed_at,
      topics: repoData.topics || [],
      size: repoData.size,
      default_branch: repoData.default_branch,
      private: repoData.private,
      license: repoData.license
    }

    res.json({
      success: true,
      data: repository
    })
  } catch (error) {
    console.error('Error fetching GitHub repository:', error.response?.data || error.message)
    
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'Repository not found'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch repository details'
    })
  }
})

// GET /api/github/commits/:username/:repo - Get recent commits
router.get('/commits/:username/:repo', async (req, res) => {
  try {
    const { username, repo } = req.params
    const { page = 1, per_page = 10 } = req.query

    const response = await githubApi.get(`/repos/${username}/${repo}/commits`, {
      params: {
        page,
        per_page
      }
    })

    const commits = response.data.map(commit => ({
      sha: commit.sha,
      message: commit.commit.message,
      author: {
        name: commit.commit.author.name,
        email: commit.commit.author.email,
        date: commit.commit.author.date
      },
      html_url: commit.html_url
    }))

    res.json({
      success: true,
      data: commits
    })
  } catch (error) {
    console.error('Error fetching GitHub commits:', error.response?.data || error.message)
    
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: 'Repository not found'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch commits'
    })
  }
})

module.exports = router
