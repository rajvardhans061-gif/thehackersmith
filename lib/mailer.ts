
import nodemailer from "nodemailer";

const stripHeaderControls = (value: string) =>
  value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();

const parsedPort = Number(process.env.SMTP_PORT || 465);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });

interface EnrollmentEmailData {
  name: string;
  email: string;
  contactNumber: string;
  experienceLevel: string;
  programTitle?: string;
  intent?: "enrollment" | "consultation";
  goal?: string;
  selectedCountry?: string;
}

export async function sendEnrollmentEmails(
  data: EnrollmentEmailData
) {
  const smtpFrom = stripHeaderControls(process.env.SMTP_FROM || "");
  const adminEmail = stripHeaderControls(process.env.ADMIN_EMAIL || "");
  const from = `"The Hacker Smith" <${smtpFrom}>`;

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS ||
    !smtpFrom ||
    !adminEmail
  ) {
    throw new Error("Email configuration is incomplete.");
  }

  const safeRecipient = stripHeaderControls(data.email);
  const safeNamePlain = stripHeaderControls(data.name);
  const name = escapeHtml(safeNamePlain);
  const email = escapeHtml(safeRecipient);
  const contactDisplay = data.contactNumber.trim() || "Not provided";
  const phone = escapeHtml(contactDisplay);
  const experience = escapeHtml(data.experienceLevel);
  const program = escapeHtml(data.programTitle ?? "Not specified");
  const goal = data.goal ? escapeHtml(data.goal) : "";
  const selectedCountry = data.selectedCountry
    ? escapeHtml(data.selectedCountry)
    : "";
  const requestType =
    data.intent === "consultation" ? "Free Consultation Request" : "Enrollment Inquiry";

  const applicantEmail = transporter.sendMail({
    from,
    to: safeRecipient,
    replyTo: smtpFrom,
    subject:
      data.intent === "consultation"
        ? "We received your consultation request | The Hacker Smith"
        : "We received your inquiry | The Hacker Smith",
    text: `Hello ${safeNamePlain},

Thank you for your interest in The Hacker Smith.

We have received your ${data.intent === "consultation" ? "free consultation request" : "inquiry"}${
      data.programTitle ? ` about the ${data.programTitle} program` : ""
    } and will contact you soon.

Regards,
The Hacker Smith Team`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#0B1324">
        <h2 style="color:#1D4ED8">The Hacker Smith</h2>
        <h3>Hello ${name},</h3>
        <p>Thank you for your interest in The Hacker Smith.</p>
        <p>We have received your ${
          data.intent === "consultation" ? "free consultation request" : "inquiry"
        }${data.programTitle ? ` about the <strong>${program}</strong> program` : ""}. Our team will contact you soon with the next steps.</p>
        <p>Regards,<br><strong>The Hacker Smith Team</strong></p>
        <hr />
        <small>Practical Technology Education</small>
      </div>
    `,
  });

  const adminNotification = transporter.sendMail({
    from,
    to: adminEmail,
    replyTo: safeRecipient,
    subject: `New ${requestType} | The Hacker Smith`,
    text: `New ${requestType.toLowerCase()}

Name: ${safeNamePlain}
Email: ${safeRecipient}
Contact: ${contactDisplay}
Experience: ${data.experienceLevel}
Program: ${data.programTitle ?? "Not specified"}${
      data.selectedCountry ? `\nSelected Country: ${data.selectedCountry}` : ""
    }${
      data.goal ? `\nGoal/Question: ${data.goal}` : ""
    }`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#0B1324">
        <h2 style="color:#1D4ED8">New ${requestType}</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Contact:</strong> ${phone}</p>
        <p><strong>Experience:</strong> ${experience}</p>
        <p><strong>Program:</strong> ${program}</p>
        ${selectedCountry ? `<p><strong>Selected Country:</strong> ${selectedCountry}</p>` : ""}
        ${goal ? `<p><strong>Goal / Question:</strong> ${goal}</p>` : ""}
        <hr />
        <small>The Hacker Smith Enrollment System</small>
      </div>
    `,
  });

  return Promise.all([applicantEmail, adminNotification]);
}
