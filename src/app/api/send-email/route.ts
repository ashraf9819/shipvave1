
import {NextRequest, NextResponse} from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
    const { to, subject, body } = await req.json();

    const user = process.env.GMAIL_EMAIL || 'ashrafkhan9819@gmail.com';
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!pass) {
        console.error('Gmail credentials are not set in environment variables.');
        return NextResponse.json({ error: 'Server configuration error: missing email credentials.' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: user,
            pass: pass,
        },
    });

    const mailOptions = {
        from: `ShipVave . ashrfkhan9819@gmail.com`,
        to: to,
        subject: subject,
        text: body,
    };

    try {
        await transporter.sendMail(mailOptions);
        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
    }
}
