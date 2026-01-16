const { validationResult } = require("express-validator");


module.exports = (req, res, next) => {

    const error = validationResult(req);

    if (!error.notEmpty()) {
        return res.status(400).json({
            sucess: false,
            error: error.array(),
        }
        )
    }

    next();

};