const { basename } = require("node:path");

// Require the neighboring JSON file from CommonJS.
function loadTheme(path = "./example.json") {
  const { name, enabled } = require(path);
  return { file: basename(path), name, enabled };
}

module.exports = { loadTheme };
