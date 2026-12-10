import { getDb } from '../../lib/db';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const sql = await getDb();
    await sql`SELECT 1`;
    return Response.json({ status: 'ok', database: 'connected' });
  } catch (e) {
    return Response.json({ status: 'error', database: 'disconnected' }, { status: 500 });
  }
}
