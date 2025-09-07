import { NextResponse } from 'next/server';
import { sampleKnowledge } from '../../../data/knowledge.sample';

export async function GET() {
  try {
    // Prefer environment variable (JSON string) if provided
    const raw = process.env.KNOWLEDGE_JSON || '';
    if (raw) {
      try {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return NextResponse.json({ items: arr });
      } catch (e) {
        return NextResponse.json({ error: 'KNOWLEDGE_JSON parse error' }, { status: 400 });
      }
    }
    return NextResponse.json({ items: sampleKnowledge });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'unknown error' }, { status: 500 });
  }
}

