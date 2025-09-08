// IMPORTANT: This file is used to mark emails as read. Do not edit it.
import {NextResponse} from 'next/server';

export async function PATCH(
  req: Request,
  {params}: {params: {id: string}}
) {
  const {id} = params;
  console.log(`Marking mail ${id} as read`);
  // In a real app, you'd update the database here.
  return NextResponse.json({success: true});
}
