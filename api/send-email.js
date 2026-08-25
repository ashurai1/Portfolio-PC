const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { name, company, email, message } = req.body || {};

    if (!name || !email || !message) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const user = process.env.FOLIO_EMAIL;
    const pass = process.env.FOLIO_PASSWORD;

    if (!user || !pass) {
        return res.status(500).json({ message: 'Email is not configured' });
    }

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        auth: { user, pass },
    });

    try {
        await transporter.verify();
        await transporter.sendMail({
            from: `"${name}" <${user}>`,
            to: 'raiashwani151104@gmail.com',
            subject: `${name} <${email}> ${
                company ? `from ${company}` : ''
            } submitted a contact form`,
            text: String(message),
        });
        return res.status(200).json({ message: 'success' });
    } catch (e) {
        console.error(e);
        return res.status(500).json({ message: 'Failed to send email' });
    }
};
