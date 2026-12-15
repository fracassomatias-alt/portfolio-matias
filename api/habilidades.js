const habilidades = ["python","javascript"];
module.exports = (req,res)=>{
    res.status(200).json(habilidades)
}