import dbConnect from "../../../lib/mongodb";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

const StudentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  kelas: String,
  jurusan: String,
});

const Student = mongoose.models.Student || mongoose.model("Student", StudentSchema);

function isAuthorized(request) {
  const apiKey = request.headers.get('x-api-key');
  return apiKey && apiKey === process.env.API_KEY;
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized - API Key required' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const students = await Student.find();
    return NextResponse.json(students);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized - API Key required' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const body = await request.json();
    const student = new Student(body);
    await student.save();
    return NextResponse.json(student, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized - API Key required' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    
    const student = await Student.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json(student);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized - API Key required' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    await Student.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Student deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
