import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com",
      pass: "YOUR_APP_PASSWORD"
    }
  });

  await transporter.sendMail({
    from: email,
    to: "YOUR_EMAIL@gmail.com",
    subject: "New Contact Form Message",
    text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`
  });

  res.send({ status: "success" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
