import express from "express";

const router = express.Router();

// POST /api/v1/reservation/send
router.post("/send", (req, res) => {
  const { firstName, lastName, email, phone, date, time } = req.body;

  // Here you can save to DB if needed
  console.log("Reservation received:", req.body);

  res.json({
    success: true,
    message: `Reservation received for ${firstName} ${lastName}`,
  });
});

export default router;
