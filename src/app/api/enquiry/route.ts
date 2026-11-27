import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { LeadEnquiry } from '@/types';

// In-memory lead cache for serverless fallback persistence
const inMemoryLeads: LeadEnquiry[] = [];

function getStoragePath(): string {
  const isVercel = process.env.VERCEL === '1';
  if (isVercel) {
    return path.join('/tmp', 'travel_dash_krabi_phuket_leads.json');
  }
  return path.join(process.cwd(), 'data', 'leads.json');
}

function loadLeads(): LeadEnquiry[] {
  try {
    const filePath = getStoragePath();
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[Enquiry API] Could not read file storage, falling back to memory:', err);
  }
  return inMemoryLeads;
}

function saveLead(lead: LeadEnquiry): boolean {
  inMemoryLeads.unshift(lead);

  try {
    const filePath = getStoragePath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const currentLeads = loadLeads();
    const exists = currentLeads.some((l) => l.id === lead.id);
    const updated = exists ? currentLeads : [lead, ...currentLeads];
    fs.writeFileSync(filePath, JSON.stringify(updated, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('[Enquiry API] Could not persist to disk, retained in memory:', err);
    return true;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      whatsappNumber,
      preferredDepartureDate,
      travellingWith,
      numberOfTravellers = '2 Travellers',
      selectedAddons = [],
      totalEstimatedPrice,
      source = 'Hero Enquiry Form',
    } = body;

    const errors: Record<string, string> = {};

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (minimum 2 characters).';
    }

    if (!whatsappNumber || typeof whatsappNumber !== 'string') {
      errors.whatsappNumber = 'Please enter a valid WhatsApp number.';
    } else {
      const cleanedDigits = whatsappNumber.replace(/[^0-9]/g, '');
      if (cleanedDigits.length < 10) {
        errors.whatsappNumber = 'Please enter a valid 10-digit WhatsApp number.';
      }
    }

    if (!preferredDepartureDate || typeof preferredDepartureDate !== 'string') {
      errors.preferredDepartureDate = 'Please select your preferred travel date.';
    }

    if (!travellingWith || typeof travellingWith !== 'string') {
      errors.travellingWith = 'Please select who you are travelling with.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const leadId = `TD-KP-${timestamp}-${randomSuffix}`;

    const sanitizedAddons = Array.isArray(selectedAddons)
      ? selectedAddons.filter((item): item is string => typeof item === 'string')
      : [];

    const newLead: LeadEnquiry = {
      id: leadId,
      fullName: fullName.trim(),
      whatsappNumber: whatsappNumber.trim(),
      preferredDepartureDate: preferredDepartureDate.trim(),
      travellingWith: travellingWith.trim(),
      numberOfTravellers: String(numberOfTravellers || '2 Travellers').trim(),
      selectedAddons: sanitizedAddons,
      totalEstimatedPrice:
        typeof totalEstimatedPrice === 'number' && totalEstimatedPrice > 0
          ? totalEstimatedPrice
          : 202000,
      submittedAt: new Date().toISOString(),
      source: String(source),
      status: 'NEW',
    };

    saveLead(newLead);

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newLead),
        }).catch((err) => console.warn('[Enquiry Webhook Forward Error]', err));
      } catch {
        // Non-blocking webhook forwarding
      }
    }

    const params = new URLSearchParams({
      leadId,
      name: newLead.fullName,
      date: newLead.preferredDepartureDate,
      with: newLead.travellingWith,
      travellers: newLead.numberOfTravellers,
    });
    if (sanitizedAddons.length > 0) {
      params.set('addons', sanitizedAddons.join(','));
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your Krabi & Phuket enquiry has been received!',
        leadId,
        lead: newLead,
        redirectUrl: `/thank-you-thailand?${params.toString()}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Enquiry API Error]:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to submit your enquiry right now. Please try again or WhatsApp +91 90577 06333.',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format');
  const leads = loadLeads();

  if (format === 'csv') {
    const headers = [
      'Lead ID',
      'Full Name',
      'WhatsApp Number',
      'Departure Date',
      'Travelling With',
      'Travellers',
      'Add-ons',
      'Total Price',
      'Submitted At',
      'Status',
    ];
    const rows = leads.map((l) => [
      `"${l.id}"`,
      `"${l.fullName.replace(/"/g, '""')}"`,
      `"${l.whatsappNumber.replace(/"/g, '""')}"`,
      `"${l.preferredDepartureDate.replace(/"/g, '""')}"`,
      `"${l.travellingWith.replace(/"/g, '""')}"`,
      `"${l.numberOfTravellers.replace(/"/g, '""')}"`,
      `"${(l.selectedAddons || []).join('; ').replace(/"/g, '""')}"`,
      `"${l.totalEstimatedPrice || 202000}"`,
      `"${l.submittedAt}"`,
      `"${l.status || 'NEW'}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="travel_dash_krabi_phuket_leads.csv"',
      },
    });
  }

  return NextResponse.json({
    success: true,
    totalCount: leads.length,
    leads,
  });
}
