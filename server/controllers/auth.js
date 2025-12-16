function register(res,res){
    console.log("Se ejecuta");
    res.status(200).send({message: "ok"});
}

module.exports = {
    register,
};