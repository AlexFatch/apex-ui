import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { data: session } = await supabase.auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, frequency, recipients, reportType, filters } =
      await request.json();

    const { data, error } = await supabase
      .from("scheduled_reports")
      .insert({
        user_id: session.user.id,
        name,
        frequency,
        recipients,
        report_type: reportType,
        filters,
        next_run: new Date(),
      })
      .select();

    if (error) throw error;

    // Log action
    await supabase.from("audit_logs").insert({
      user_id: session.user.id,
      action: "CREATE_SCHEDULED_REPORT",
      resource: "scheduled_reports",
      details: { report_id: data[0]?.id, name },
    });

    return NextResponse.json({ data: data[0] });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { data: session } = await supabase.auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("scheduled_reports")
      .select("*")
      .eq("user_id", session.user.id)
      .eq("enabled", true);

    if (error) throw error;

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
