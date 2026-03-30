import { supabase } from "@/lib/supabase";
import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { data: session } = await supabase.auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reportId, recipients, subject, htmlContent } = await request.json();

    // Verify ownership
    const { data: report, error: reportError } = await supabase
      .from("scheduled_reports")
      .select("*")
      .eq("id", reportId)
      .eq("user_id", session.user.id)
      .single();

    if (reportError || !report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    // Send email
    const result = await resend.emails.send({
      from: "noreply@apex-ui.com",
      to: recipients || report.recipients,
      subject: subject || `APEX Report: ${report.name}`,
      html: htmlContent,
    });

    // Log action
    await supabase.from("audit_logs").insert({
      user_id: session.user.id,
      action: "SEND_REPORT_EMAIL",
      resource: "scheduled_reports",
      details: { report_id: reportId, recipients },
    });

    // Update last_run
    await supabase
      .from("scheduled_reports")
      .update({ last_run: new Date() })
      .eq("id", reportId);

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
