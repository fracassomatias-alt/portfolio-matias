const habilidades = ["python", "javascript","git/github","html","css","node.js"];
module.exports = (req, res) => {
  res.status(200).json(habilidades);
};
