import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json({ message: 'success', error: false });
  } catch (e) {
    console.log({ e });
    return NextResponse.json({ message: 'failure', error: true });
  }
}
