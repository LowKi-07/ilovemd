import "dotenv/config";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const { data, error } = await resend.emails.send({
  from: `ilovemd <${process.env.FROM_EMAIL}>`,
  to: [process.env.TEST_TO_EMAIL],
  subject: "ilovemd email test",
  text: "Success! Your Node.js app can send emails using Resend.",
});

if (error) {
  console.error("Failed:", error);
  process.exitCode = 1;
} else {
  console.log("Email accepted by Resend!");
  console.log("Email ID:", data.id);
}
