
import {NextRequest, NextResponse} from 'next/server';
import nodemailer from 'nodemailer';

// Function to generate a random 6-digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export async function POST(req: NextRequest) {
    const { to, type, subject: customSubject, body: customBody } = await req.json();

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

    const otp = generateOTP();
    let subject = '';
    let body = '';

    switch (type) {
        case 'signup':
            subject = 'Welcome to ShipVave! Verify your email';
            body = `Your OTP for signup is: <strong>${otp}</strong>`;
            break;
        case 'withdrawal':
            subject = 'Withdrawal Verification';
            body = `Your OTP for withdrawal is: <strong>${otp}</strong>`;
            break;
        case 'transfer':
            subject = 'Transfer Verification';
            body = `Your OTP for transfer is: <strong>${otp}</strong>`;
            break;
        case 'custom':
             subject = customSubject;
             body = customBody;
            break;
        default:
            return NextResponse.json({ error: 'Invalid request type.' }, { status: 400 });
    }

    const mailOptions = {
        from: `ShipVave <${user}>`,
        to: to,
        subject: subject,
        html: `<p>${body}</p>`,
    };

    try {
        await transporter.sendMail(mailOptions);
        // For OTP flows, we return the OTP to the client for verification.
        if (type !== 'custom') {
            return NextResponse.json({ message: 'Email sent successfully', otp: otp }, { status: 200 });
        }
        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
    }
}
