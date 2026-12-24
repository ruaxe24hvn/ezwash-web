import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const DEFAULT_SOURCE = "ezwash_home";
const MAX_FULL_NAME_LENGTH = 200;
const MAX_INTEREST_LENGTH = 200;
const MAX_NOTE_LENGTH = 2000;
const MAX_SOURCE_LENGTH = 100;
const MIN_PHONE_DIGITS = 9;
const MAX_PHONE_DIGITS = 15;

interface FieldErrors {
  full_name?: string;
  phone?: string;
  interest?: string;
  note?: string;
  source?: string;
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  if (!isPlainObject(body)) {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  const full_name = asTrimmedString(body.full_name ?? body.fullName);
  const phone = asTrimmedString(body.phone);
  const interest = asTrimmedString(body.interest);
  const rawNote = body.note;
  const trimmedNote = asTrimmedString(rawNote);
  const note = trimmedNote ? trimmedNote : null;
  const source = asTrimmedString(body.source) || DEFAULT_SOURCE;

  const fieldErrors: FieldErrors = {};

  if (!full_name) {
    fieldErrors.full_name = "Vui lòng nhập họ và tên.";
  } else if (full_name.length > MAX_FULL_NAME_LENGTH) {
    fieldErrors.full_name = "Họ và tên quá dài (tối đa 200 ký tự).";
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    fieldErrors.phone = "Vui lòng nhập số điện thoại hoặc Zalo.";
  } else if (phoneDigits.length < MIN_PHONE_DIGITS) {
    fieldErrors.phone = "Số điện thoại phải có tối thiểu 9 chữ số.";
  } else if (phoneDigits.length > MAX_PHONE_DIGITS) {
    fieldErrors.phone = "Số điện thoại không hợp lệ.";
  }

  if (!interest) {
    fieldErrors.interest = "Vui lòng chọn mảng quan tâm.";
  } else if (interest.length > MAX_INTEREST_LENGTH) {
    fieldErrors.interest = "Mảng quan tâm không hợp lệ.";
  }

  if (rawNote !== undefined && rawNote !== null && typeof rawNote !== "string") {
    fieldErrors.note = "Ghi chú không hợp lệ.";
  } else if (trimmedNote.length > MAX_NOTE_LENGTH) {
    fieldErrors.note = "Ghi chú quá dài (tối đa 2000 ký tự).";
  }

  if (source.length > MAX_SOURCE_LENGTH) {
    fieldErrors.source = "Nguồn dữ liệu không hợp lệ.";
  }

  const firstError =
    fieldErrors.full_name ??
    fieldErrors.phone ??
    fieldErrors.interest ??
    fieldErrors.note ??
    fieldErrors.source;

  if (firstError) {
    return NextResponse.json(
      { error: firstError, fieldErrors },
      { status: 400 }
    );
  }

  let supabase: ReturnType<typeof getSupabaseAdmin>;
  try {
    supabase = getSupabaseAdmin();
  } catch (configError) {
    console.error("Supabase admin configuration error:", configError);
    return NextResponse.json(
      {
        error:
          "Hệ thống lưu thông tin chưa được cấu hình. Vui lòng liên hệ trực tiếp qua Zalo hoặc Hotline.",
      },
      { status: 500 }
    );
  }

  const { data, error } = await supabase
    .from("leads")
    .insert({
      full_name,
      phone,
      interest,
      note,
      source,
    })
    .select("id, full_name, phone, interest, note, source, created_at")
    .single();

  if (error) {
    console.error("Supabase leads insert failed:", error);
    return NextResponse.json(
      {
        error:
          "Không thể lưu yêu cầu tư vấn lúc này. Vui lòng thử lại sau hoặc liên hệ trực tiếp qua Zalo/Hotline.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message: "Đã ghi nhận yêu cầu tư vấn thành công.",
      data,
    },
    { status: 201 }
  );
}
