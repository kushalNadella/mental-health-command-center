/**
 * Auth Controller Placeholder
 * Sprint 1 Foundation - Dummy Auth Endpoints Only
 */

export const login = (req, res) => {
  const { email } = req.body || {};
  return res.status(200).json({
    success: true,
    message: "Login successful (Sprint 1 dummy response)",
    user: {
      id: "usr_dummy_001",
      email: email || "operator@commandcenter.health",
      name: "Duty Controller",
      role: "OPERATOR"
    },
    token: "dummy_jwt_token_sprint_1"
  });
};

export const register = (req, res) => {
  const { email, name } = req.body || {};
  return res.status(201).json({
    success: true,
    message: "User registered successfully (Sprint 1 dummy response)",
    user: {
      id: "usr_dummy_002",
      email: email || "newuser@commandcenter.health",
      name: name || "New Specialist",
      role: "SPECIALIST"
    }
  });
};
