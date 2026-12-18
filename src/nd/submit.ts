import { toE164 } from './attribution'
import { client } from './config'
import type { Program } from './programs'
import { adsConversion, fbTrack, gaTrack, identify } from './tracking'
import { sendBooking, sendLead, type BookingData } from './webhook'

// Kit oficial (novodash-workflows cfd8e3b), na forma do kit de uma academia só: sem o parâmetro de unidade.
// The only place that counts a lead or a booking. BookingForm calls it, and so does any other
// form (a campaign, a traffic test): the screen changes, the sends and conversions do not.

// Same page load, same person: counted once, whatever form asks. Both email and phone must match,
// so two friends (referral) or a corrected number are never swallowed.
const sent = new Set<string>()
const person = (d: BookingData) => [client.ghl.locationId, d.email.trim().toLowerCase(), toE164(d.phone)]
function first(...key: string[]) {
  const k = JSON.stringify(key)
  return !sent.has(k) && Boolean(sent.add(k))
}

/** Webhook 1 (+ n8n copy), Lead (Pixel + CAPI), generate_lead, Ads Lead. False when this person was already sent. */
export function submitLead(data: BookingData, program: Program | null, source: string, extra?: Record<string, unknown>) {
  if (!first('lead', ...person(data))) return false
  const user = { name: data.fullName.trim(), email: data.email.trim(), phone: toE164(data.phone) }
  const who = program?.audience ?? data.preferredAudience
  // Identify before the Lead fires, or Advanced Matching and Enhanced Conversions miss it.
  identify(user)
  sendLead(data, program, source, extra)
  fbTrack('Lead', { content_category: who }, user)
  gaTrack('generate_lead', { audience: who })
  adsConversion(client.tracking.adsLeadLabel)
  return true
}

/** Schedule (Pixel + CAPI), trial_booked, Ads Trial Booked and, with a real slot, Webhook 2. */
export function submitBooking(data: BookingData, program: Program | null, source: string) {
  const slot = program && data.date && data.time
  if (slot && !first('booking', ...person(data), data.childName.trim(), program.calendar_id, data.date, data.time)) return false
  const user = { name: data.fullName.trim(), email: data.email.trim(), phone: toE164(data.phone) }
  const who = program?.audience ?? data.preferredAudience
  fbTrack('Schedule', { content_category: who }, user)
  gaTrack('trial_booked', { audience: who })
  adsConversion(client.tracking.adsBookedLabel)
  if (slot) sendBooking(data, program, source)
  return true
}
