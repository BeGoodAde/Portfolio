import express from 'express';
import fetch from 'node-fetch';
const router = express.Router();

// Get GitHub repositories
router.get('/repos', async (req, res) => {
  try {
    const response = await fetch('https://api.github.com/users/BeGoodAde/repos');
    const repos = await response.json();
    
    const formattedRepos = repos.map(repo => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      updated_at: repo.updated_at
    }));
    
    res.json(formattedRepos);
  } catch (error) {
    console.error('GitHub API error:', error);
    res.status(500).json({ error: 'Failed to fetch GitHub repositories' });
  }
});

// Get GitHub user activity
router.get('/activity', async (req, res) => {
  try {
    const response = await fetch('https://api.github.com/users/BeGoodAde');
    const userData = await response.json();
    
    res.json({
      login: userData.login,
      public_repos: userData.public_repos,
      followers: userData.followers,
      following: userData.following,
      created_at: userData.created_at,
      updated_at: userData.updated_at
    });
  } catch (error) {
    console.error('GitHub API error:', error);
    res.status(500).json({ error: 'Failed to fetch GitHub activity' });
  }
});

export default router;
