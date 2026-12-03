const jwt = require("jsonwebtoken");

// VERIFY TOKEN
exports.auth = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ msg: "No token" });
  }

  try {
    const token = authorization.startsWith("Bearer ")
      ? authorization.slice(7).trim()
      : authorization.trim();

    if (!token) {
      return res.status(401).json({ msg: "No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded?.id) {
      return res.status(401).json({ msg: "Invalid token" });
    }

    req.user = { id: String(decoded.id), role: decoded.role };
    next();
  } catch (err) {
    console.error("JWT Auth Error:", err.message);
    res.status(401).json({ msg: "Invalid token" });
  }
};

// ADMIN ONLY
exports.admin = (req, res, next) => {
  // Now req.user.role will exist because we attached 'decoded' above
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admin access denied" });
  }
  next();
};