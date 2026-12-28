import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import {
  validateCollaborationForm,
  type CollaborationApiErrorResponse,
  type CollaborationApiSuccessResponse,
  type CollaborationFormData,
  type CollaborationSubmissionRecord,
} from "@/lib/collaboration";

function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString(36).slice(-2).toUpperCase();
  return `MP-${stamp}${digits}`;
}

async function persistSubmission(record: CollaborationSubmissionRecord): Promise<void> {
  const dataDir = path.join(process.cwd(), ".data");
  const filePath = path.join(dataDir, "collaboration-requests.json");

  await fs.mkdir(dataDir, { recursive: true });

  let existing: CollaborationSubmissionRecord[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      existing = parsed as CollaborationSubmissionRecord[];
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const errorPayload: CollaborationApiErrorResponse = {
      ok: false,
      error: "فرمت درخواست نامعتبر است.",
    };
    return NextResponse.json(errorPayload, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    const errorPayload: CollaborationApiErrorResponse = {
      ok: false,
      error: "اطلاعات فرم نامعتبر است.",
    };
    return NextResponse.json(errorPayload, { status: 400 });
  }

  const { valid, data, fieldErrors } = validateCollaborationForm(
    body as Partial<CollaborationFormData>
  );

  if (!valid) {
    const errorPayload: CollaborationApiErrorResponse = {
      ok: false,
      error: "لطفاً فیلدهای مشخص‌شده را بررسی و تکمیل کنید.",
      fieldErrors,
    };
    return NextResponse.json(errorPayload, { status: 400 });
  }

  const referenceCode = generateReferenceCode();
  const submittedAt = new Date().toISOString();

  const record: CollaborationSubmissionRecord = {
    ...data,
    referenceCode,
    submittedAt,
  };

  try {
    await persistSubmission(record);
  } catch (error) {
    // On read-only serverless hosts we still acknowledge the submission
    // and log it so nothing crashes for the user.
    console.warn("[api/collaboration] Could not persist to disk; logging request", error);
  }

  console.info("[api/collaboration] New collaboration request received", {
    referenceCode: record.referenceCode,
    fullName: record.fullName,
    contactPreference: record.contactPreference,
    collaborationType: record.collaborationType,
    timeline: record.timeline || undefined,
    budget: record.budget || undefined,
    submittedAt: record.submittedAt,
  });

  const payload: CollaborationApiSuccessResponse = {
    ok: true,
    referenceCode,
    submittedAt,
  };

  return NextResponse.json(payload, { status: 201 });
}
