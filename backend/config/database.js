const knex = require('knex')
require('dotenv').config()

const environment = process.env.NODE_ENV || 'development'

const config = {
  development: {
    client: process.env.DB_CLIENT || 'sqlite3',
    connection: process.env.DB_CLIENT === 'pg' ? {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'cv_portfolio'
    } : {
      filename: process.env.DB_FILENAME || './cv_portfolio.db'
    },
    useNullAsDefault: true,
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  },
  production: {
    client: 'pg',
    connection: process.env.DATABASE_URL || {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: { rejectUnauthorized: false }
    },
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  }
}

const db = knex(config[environment])

// Test database connection
db.raw('SELECT 1+1 as result')
  .then(() => {
    console.log('✅ Database connected successfully')
  })
  .catch((err) => {
    console.error('❌ Database connection failed:', err.message)
  })

module.exports = db
