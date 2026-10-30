import { NextResponse } from 'next/server';
import { isEmailConfigured, sendEnquiryEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    if (!isEmailConfigured()) {
      console.error('Contact form: SMTP environment variables are missing.');
      return NextResponse.json(
        {
          error:
            'Email delivery is not configured yet. Please contact us directly at info@miytech.in.',
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const email = String(body.email ?? '').trim();
    const course = String(body.course ?? '').trim();
    const message = String(body.message ?? '').trim();

    if (!name) {
      return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
    }

    if (!phone) {
      return NextResponse.json(
        { error: 'Phone number is required.' },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!course) {
      return NextResponse.json(
        { error: 'Please select a program.' },
        { status: 400 }
      );
    }

    await sendEnquiryEmail({ name, phone, email, course, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form email failed:', error);
    return NextResponse.json(
      {
        error:
          'Unable to send your enquiry right now. Please email info@miytech.in or call +91 95157 69681.',
      },
      { status: 500 }
    );
  }
}
