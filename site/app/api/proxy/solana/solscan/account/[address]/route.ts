// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { NextRequest } from 'next/server';
import { proxyHandler } from '@/lib/proxy/handler';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ address: string }> }
) {
  const params = await context.params;
  return proxyHandler({
    source: 'solscan',
    endpoint: `/account/detail`,
    params: { address: params.address },
    cache: { ttl: 60 },
  }, request);
}
