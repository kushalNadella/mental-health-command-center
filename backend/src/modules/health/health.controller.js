/**
 * Health Controller
 * Requirement: GET /api/health returns { "status": "running" }
 */

export const getHealthStatus = (req, res) => {
  return res.status(200).json({
    status: "running"
  });
};
