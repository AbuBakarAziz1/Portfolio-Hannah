import { connectToDatabase } from '@/lib/mongodb';
import { PortfolioItem, Category } from '@/lib/models';

export async function GET() {
  await connectToDatabase();
  const items = await PortfolioItem.find({}).populate('category');
  return Response.json(items);
}

export async function POST(request) {
  await connectToDatabase();
  const data = await request.json();
  const item = await PortfolioItem.create(data);
  return Response.json(item);
}
