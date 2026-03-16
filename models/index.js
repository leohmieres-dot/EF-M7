const User = require('./User');
const Board = require('./Board');
const List = require('./List');
const Card = require('./Card');

// 1. Un Usuario tiene muchos Tableros
User.hasMany(Board, { onDelete: 'CASCADE' });
Board.belongsTo(User);

// 2. Un Tablero tiene muchas Listas
Board.hasMany(List, { onDelete: 'CASCADE' });
List.belongsTo(Board);

// 3. Una Lista tiene muchas Tarjetas
List.hasMany(Card, { onDelete: 'CASCADE' });
Card.belongsTo(List);

module.exports = { User, Board, List, Card };