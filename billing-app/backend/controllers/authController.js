const db = require("../config/db");
const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
exports.login = (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    async (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(401).json({
          message: "Invalid username or password",
        });
      }

      const user = result[0];

      const otp = Math.floor(
        100000 + Math.random() * 900000
      ).toString();

      const expiry = new Date(
        Date.now() + 5 * 60 * 1000
      );

      db.query(
        "UPDATE users SET otp=?, otp_expiry=? WHERE id=?",
        [otp, expiry, user.id],
        async (err2) => {
          if (err2) {
            return res.status(500).json(err2);
          }

          try {
            await transporter.sendMail({
              from: process.env.EMAIL_USER,
              to: user.email,
              subject: "JMD Login OTP",
              html: `
                <h2>JMD Tech Solution</h2>
                <p>Your OTP is:</p>
                <h1>${otp}</h1>
                <p>Valid for 5 minutes.</p>
              `,
            });

            res.json({
              success: true,
              otpSent: true,
              username: user.username,
            });
          } catch (mailError) {
  console.log("MAIL ERROR:", mailError);

  res.status(500).json({
    message: mailError.message,
  });
}
        }
      );
    }
  );
};
exports.verifyOtp = (req, res) => {
  const { username, otp } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const user = result[0];

      if (user.otp !== otp) {
        return res.status(400).json({
          message: "Invalid OTP",
        });
      }

      if (
        new Date(user.otp_expiry) <
        new Date()
      ) {
        return res.status(400).json({
          message: "OTP Expired",
        });
      }

      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      });
    }
  );
};