const { interpret } = require('./lib/sprint');

function main(program) {
  return interpret(program);
}

module.exports = { main };