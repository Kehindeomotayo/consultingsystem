export function cleanupMiddleware(req, res, next) {
    const cleanup = () => {
        req.removeAllListeners();
        res.removeAllListeners();
    };

    res.on('finish', cleanup);
    res.on('close', cleanup);
    next();
}