import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

export const dynamic = 'force-static';

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}
let client = null;

async function getMongoClient() {
  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }
  return client;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { projectId, log } = body;
    if (!projectId || !log) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const mongoClient = await getMongoClient();
    const db = mongoClient.db('codexforge');
    const collection = db.collection('projects');

    await collection.updateOne(
      { id: projectId },
      { 
        $push: { logs: log },
        $set: { updatedAt: new Date().toISOString() }
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[API Log] MongoDB POST error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
