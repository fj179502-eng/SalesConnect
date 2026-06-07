import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, html) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.error("❌ CRITICAL ERROR: EMAIL_USER or EMAIL_PASS is missing in .env file!");
        throw new Error("Email configuration missing in .env");
    }

    // Check if using placeholder values
    if (process.env.EMAIL_USER === "your-email@gmail.com") {
        console.error("❌ ERROR: Please replace 'your-email@gmail.com' in .env with your actual Gmail.");
        throw new Error("Gmail configuration still using placeholders");
    }

    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true, // Use SSL
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS // MUST be a Google App Password
            }
        });

        console.log("Attempting to send email from:", process.env.EMAIL_USER);
        console.log("Sending email to:", to);

        const info = await transporter.sendMail({
            from: `"SalesConnect" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html
        });

        console.log("✅ Email sent successfully:", info.response);
        return info;

    } catch (error) {
        console.error("--- EMAIL ERROR ---");
        console.error("Code:", error.code);
        console.error("Response:", error.response);

        if (error.code === 'EAUTH' || error.responseCode === 535) {
            console.error("❌ Gmail authentication failed!");
            console.error("👉 Reason: EMAIL_PASS is likely your regular password or a placeholder.");
            console.error("👉 Fix: It MUST be a 16-character 'App Password'.");
            console.error("👉 Enable 2-Step Verification first, then generate an App Password.");
            console.error("🔗 Guide: https://support.google.com/mail/?p=BadCredentials");
        }

        throw new Error(`Email sending failed: ${error.message}`);
    }
};