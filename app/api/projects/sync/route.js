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
    const { projectId, ...projectData } = body;
    if (!projectId) {
      return NextResponse.json({ error: 'Missing projectId' }, { status: 400 });
    }

    const mongoClient = await getMongoClient();
    const db = mongoClient.db('codexforge');
    const collection = db.collection('projects');

    await collection.updateOne(
      { id: projectId },
      { 
        $set: { 
          ...projectData, 
          updatedAt: new Date().toISOString() 
        } 
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[API Sync] MongoDB POST error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    if (!projectId) {
      return NextResponse.json({ error: 'Missing projectId query parameter' }, { status: 400 });
    }

    const mongoClient = await getMongoClient();
    const db = mongoClient.db('codexforge');
    const collection = db.collection('projects');

    const project = await collection.findOne({ id: projectId });
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error('[API Sync] MongoDB GET error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
