// middleware/adminMiddleware.js
exports.requireAdmin = (requiredPrivileges = []) => {
    return (req, res, next) => {
        if (!req.user?.isAdmin) {
            return res.status(403).json({ error: 'Admin access required' });
        }

        if (requiredPrivileges.length > 0) {
            const hasPrivileges = requiredPrivileges.every(priv =>
                req.user.adminPrivileges.includes(priv)
            );

            if (!hasPrivileges) {
                return res.status(403).json({
                    error: 'Insufficient admin privileges'
                });
            }
        }

        next();
    };
};