# APEX UI - All Features Setup Guide

Complete setup for PDF Export, Email Reports, Real-time Sync, and Role-Based Access

## ✅ Features Implemented

### 1. 📄 PDF & CSV Export

- Export dashboards as PDF using jsPDF + html2canvas
- Download data as CSV spreadsheets
- Import/export functionality for data backup

### 2. 📧 Email Reports

- Schedule reports (daily/weekly/monthly)
- Send to multiple recipients
- Email delivery via Resend
- Audit logging for all exports

### 3. ⚡ Real-time Sync

- WebSocket subscriptions via Supabase
- Live dashboard updates
- Automatic data refresh when changed by other users
- Zero-latency collaboration

### 4. 🔐 Role-Based Access

- Three roles: User, Manager, Admin
- Fine-grained permissions system
- Audit logs for compliance
- Team data access control

---

## Setup Instructions

### Step 1: Update Supabase Schema

Add roles and advanced features:

1. Go to your Supabase dashboard SQL Editor
2. Copy contents from `roles-schema.sql`
3. Paste and execute

### Step 2: Set Up Email Service (Resend)

For automated email reports:

1. Go to https://resend.com
2. Sign up for free account
3. Create API key from dashboard
4. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   ```

### Step 3: Configure PDF Export

Already installed! Just use in your components:

```jsx
import { exportToPDF, downloadCSV } from "@/lib/export";

// Export dashboard
const handleExport = async () => {
  const result = await exportToPDF("dashboard-id", "report.pdf");
  if (result.success) {
    alert("Exported!");
  }
};

// Or download as CSV
downloadCSV(data, "sales-data.csv");
```

### Step 4: Enable Real-time Subscriptions

In your components:

```jsx
import { useRealtimeSalesData } from "@/lib/realtime";

export default function Dashboard() {
  const { data, loading } = useRealtimeSalesData(userId);

  // Data updates automatically when changed
  return <div>{/* Your dashboard */}</div>;
}
```

### Step 5: Implement Role-Based Access

In your API routes:

```jsx
import { canPerform, PERMISSIONS } from "@/lib/permissions";

export async function GET(request) {
  const userId = getUserId(request);

  // Check permission
  const allowed = await canPerform(userId, PERMISSIONS.EXPORT_DATA);
  if (!allowed) {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  // Continue with endpoint
}
```

---

## API Routes

### Export & Reports

- `POST /api/sales-data` - Upload CSV data
- `GET /api/sales-data` - Fetch user data
- `POST /api/scheduled-reports` - Create scheduled report
- `GET /api/scheduled-reports` - List reports
- `POST /api/send-report` - Send report via email
- `GET /api/audit-logs` - View activity logs

---

## Pages Available

- `/auth/login` - Login page
- `/auth/signup` - Sign up page
- `/export` - Export & reports management
- `/components` - Component showcase
- `/docs` - Documentation

---

## Testing Checklist

- [ ] Supabase schema updated
- [ ] Resend API key added
- [ ] PDF export works
- [ ] CSV download works
- [ ] Real-time updates working
- [ ] Scheduled reports creating
- [ ] Audit logs recording actions
- [ ] Role-based access working

---

## Production Deployment

1. Set all environment variables in production
2. Configure Supabase for production
3. Set up email domain with Resend
4. Enable Row Level Security (RLS)
5. Monitor audit logs
6. Set up backup strategy

---

## Documentation Files

- `AUTH_SETUP.md` - Authentication setup
- `database.sql` - Initial schema
- `roles-schema.sql` - Advanced features schema
- `.env.local` - Environment variables

---

## Support

For issues or questions:

- Check Supabase docs: https://supabase.com/docs
- Resend docs: https://resend.com/docs
- Next.js docs: https://nextjs.org/docs
