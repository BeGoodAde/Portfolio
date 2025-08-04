const express = require('express')
const Joi = require('joi')
const db = require('../config/database')

const router = express.Router()

// Validation schema for projects
const projectSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  description: Joi.string().trim().max(1000).required(),
  github_url: Joi.string().uri().required(),
  demo_url: Joi.string().uri().allow('', null),
  technologies: Joi.array().items(Joi.string().trim().max(50)).max(20),
  featured: Joi.boolean().default(false),
  status: Joi.string().valid('active', 'archived', 'draft').default('active')
})

// GET /api/projects - Get all projects
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 12, 
      status = 'active', 
      featured,
      technology 
    } = req.query

    let query = db('projects')

    // Filter by status
    if (status !== 'all') {
      query = query.where('status', status)
    }

    // Filter by featured
    if (featured !== undefined) {
      query = query.where('featured', featured === 'true')
    }

    // Filter by technology
    if (technology) {
      query = query.whereRaw('? = ANY(technologies)', [technology])
    }

    const offset = (page - 1) * limit
    const projects = await query
      .select('*')
      .orderBy([
        { column: 'featured', order: 'desc' },
        { column: 'created_at', order: 'desc' }
      ])
      .limit(limit)
      .offset(offset)

    const total = await db('projects')
      .where(builder => {
        if (status !== 'all') builder.where('status', status)
        if (featured !== undefined) builder.where('featured', featured === 'true')
        if (technology) builder.whereRaw('? = ANY(technologies)', [technology])
      })
      .count('* as count')
      .first()

    res.json({
      success: true,
      data: projects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(total.count),
        pages: Math.ceil(total.count / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects'
    })
  }
})

// GET /api/projects/:id - Get single project
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const project = await db('projects')
      .where({ id })
      .first()

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      })
    }

    res.json({
      success: true,
      data: project
    })
  } catch (error) {
    console.error('Error fetching project:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project'
    })
  }
})

// POST /api/projects - Create new project
router.post('/', async (req, res) => {
  try {
    // Validate request body
    const { error, value } = projectSchema.validate(req.body)
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      })
    }

    const [newProject] = await db('projects')
      .insert({
        ...value,
        created_at: db.fn.now(),
        updated_at: db.fn.now()
      })
      .returning('*')

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: newProject
    })
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create project'
    })
  }
})

// PUT /api/projects/:id - Update project
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params

    // Check if project exists
    const existingProject = await db('projects').where({ id }).first()
    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      })
    }

    // Validate request body
    const { error, value } = projectSchema.validate(req.body)
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      })
    }

    const [updatedProject] = await db('projects')
      .where({ id })
      .update({
        ...value,
        updated_at: db.fn.now()
      })
      .returning('*')

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: updatedProject
    })
  } catch (error) {
    console.error('Error updating project:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update project'
    })
  }
})

// DELETE /api/projects/:id - Delete project
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const deleted = await db('projects')
      .where({ id })
      .del()

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      })
    }

    res.json({
      success: true,
      message: 'Project deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting project:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete project'
    })
  }
})

// GET /api/projects/technologies/list - Get all unique technologies
router.get('/technologies/list', async (req, res) => {
  try {
    const result = await db('projects')
      .select(db.raw('DISTINCT unnest(technologies) as technology'))
      .where('status', 'active')
      .orderBy('technology')

    const technologies = result.map(row => row.technology)

    res.json({
      success: true,
      data: technologies
    })
  } catch (error) {
    console.error('Error fetching technologies:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch technologies'
    })
  }
})

module.exports = router
