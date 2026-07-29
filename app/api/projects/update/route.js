import { NextResponse } from 'next/server';
import { doc, updateDoc, getDoc, arrayUnion, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';

export async function POST(request) {
  try {
    const data = await request.json();
    const { projectId, ...updates } = data;

    if (!projectId) {
      return NextResponse.json(
        { error: 'Missing projectId' },
        { status: 400 }
      );
    }

    const projectRef = doc(db, 'projects', projectId);
    
    // Special handling for logs
    if (updates.log) {
      await updateDoc(projectRef, {
        logs: arrayUnion(updates.log),
        updatedAt: Timestamp.now()
      });
    } else {
      await updateDoc(projectRef, {
        ...updates,
        updatedAt: Timestamp.now()
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
