import { connectToDatabase } from '@/lib/mongodb';
import { Category } from '@/lib/models';

export async function GET() {
  await connectToDatabase();
  const categories = await Category.find({});
  return Response.json(categories);
}

export async function POST(request) {
  await connectToDatabase();
  const data = await request.json();
  const category = await Category.create(data);
  return Response.json(category);
}
