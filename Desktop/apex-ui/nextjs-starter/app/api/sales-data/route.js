import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { data: session } = await supabase.auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const csv = await request.text();
    const lines = csv.split("\n");
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());

    const rows = lines
      .slice(1)
      .filter((l) => l.trim())
      .map((line) => {
        const values = line.split(",");
        const row = { user_id: session.user.id };

        headers.forEach((h, i) => {
          const value = values[i]?.trim();
          if (h === "date") row.date = value;
          if (h === "product") row.product = value;
          if (h === "units") row.units = parseInt(value) || 0;
          if (h === "revenue") row.revenue = parseFloat(value) || 0;
          if (h === "category") row.category = value;
        });

        return row;
      });

    const { data, error } = await supabase.from("sales_data").insert(rows);

    if (error) throw error;

    return NextResponse.json({ success: true, count: rows.length });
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
      .from("sales_data")
      .select("*")
      .eq("user_id", session.user.id)
      .order("date", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
