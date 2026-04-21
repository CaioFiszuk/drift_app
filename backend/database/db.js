const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.resolve(__dirname, 'data.db'), { verbose: console.log });

db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    status TEXT DEFAULT 'pendente'
      CHECK (status IN ('pendente', 'em_progresso', 'concluido')),
    frequency TEXT DEFAULT 'diaria'
      CHECK (frequency IN ('diaria', 'diaria_com_excecao', 'semanal', 'quinzenal', 'mensal', 'data_fixa')),
    exceptDays TEXT DEFAULT NULL,
    daysOfWeek TEXT DEFAULT NULL,
    dueDate TEXT DEFAULT NULL
  )
`).run();

module.exports = db;