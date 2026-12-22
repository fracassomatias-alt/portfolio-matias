const proyectos = ["mi Portfolio", "proyecto s-89","clinica"];
module.exports = (req, res) => {
  res.status(200).json(proyectos);
};
