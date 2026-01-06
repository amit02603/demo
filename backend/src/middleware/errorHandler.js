const errorHandler = (err, res, req, next) => {

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({

        message: err.message,
        success: false,

    })

}
module.exports = errorHandler;