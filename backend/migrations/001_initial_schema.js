/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema
    .createTable('users', (table) => {
      table.increments('id').primary()
      table.string('email').unique().notNullable()
      table.string('password_hash').notNullable()
      table.string('name').notNullable()
      table.string('role').defaultTo('admin')
      table.boolean('is_active').defaultTo(true)
      table.timestamp('created_at').defaultTo(knex.fn.now())
      table.timestamp('updated_at').defaultTo(knex.fn.now())
      table.timestamp('last_login_at')
    })
    .createTable('cvs', (table) => {
      table.increments('id').primary()
      table.string('filename').notNullable()
      table.string('original_name').notNullable()
      table.string('file_path').notNullable()
      table.integer('file_size').notNullable()
      table.string('mime_type').notNullable()
      table.boolean('is_active').defaultTo(false)
      table.timestamp('uploaded_at').defaultTo(knex.fn.now())
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL')
    })
    .createTable('projects', (table) => {
      table.increments('id').primary()
      table.string('name').notNullable()
      table.text('description').notNullable()
      table.string('github_url').notNullable()
      table.string('demo_url')
      table.text('technologies') // Store as JSON string for SQLite compatibility
      table.boolean('featured').defaultTo(false)
      table.string('status').defaultTo('active') // Changed from enum for SQLite
      table.timestamp('created_at').defaultTo(knex.fn.now())
      table.timestamp('updated_at').defaultTo(knex.fn.now())
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL')
    })
    .createTable('contact_submissions', (table) => {
      table.increments('id').primary()
      table.string('name').notNullable()
      table.string('email').notNullable()
      table.string('subject').notNullable()
      table.text('message').notNullable()
      table.string('status').defaultTo('unread') // Changed from enum for SQLite
      table.text('notes')
      table.string('ip_address')
      table.text('user_agent')
      table.timestamp('submitted_at').defaultTo(knex.fn.now())
      table.timestamp('updated_at').defaultTo(knex.fn.now())
    })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('contact_submissions')
    .dropTableIfExists('projects')
    .dropTableIfExists('cvs')
    .dropTableIfExists('users')
}
