
const errorMiddleware = (err, req, res, next) => {
    console.error(err.message);

    if (err.name === "ValidationError" || err.name === "CastError" ||
        err.name === "SyntaxError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;
