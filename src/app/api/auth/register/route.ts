import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { userName, email, password, phoneNumber } = await request.json();

    console.log('Register details..', userName, email, password, phoneNumber);
    return NextResponse.json({ message: 'success', error: false });
  } catch (e) {
    console.log({ e });
    return NextResponse.json({ message: 'failure', error: true });
  }
}
