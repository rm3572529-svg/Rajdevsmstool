// kind: 'sms' | 'call'
// build(phone) -> { headers, body } POST ke liye, { headers, query } GET ke liye
// Free mode ka poora bharosa inhi par hai — jo 4xx de use hata do, naya daalo.
const UA = 'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0 Mobile Safari/537.36';

const H = (extra = {}) => ({
  'User-Agent': UA,
  'Accept': 'application/json, text/plain, */*',
  'Content-Type': 'application/json',
  ...extra
});

const PROVIDERS = [
  { name: 'svc_a', kind: 'sms', method: 'POST',
    url: 'https://api.example-a.com/v1/auth/otp',
    build: p => ({ headers: H(), body: JSON.stringify({ mobile: p, type: 'login' }) }) },

  { name: 'svc_b', kind: 'sms', method: 'POST',
    url: 'https://api.example-b.io/v2/verify/start',
    build: p => ({ headers: H({ Origin: 'https://example-b.io' }), body: JSON.stringify({ phone: p }) }) },

  { name: 'svc_c', kind: 'sms', method: 'GET',
    url: 'https://www.example-c.com/webapi/sendOtp',
    build: p => ({ headers: H(), query: `?number=${encodeURIComponent(p)}` }) },

  { name: 'svc_d', kind: 'sms', method: 'POST',
    url: 'https://example-d.in/api/auth/send-otp',
    build: p => ({ headers: H(), body: JSON.stringify({ mobile: p, countryCode: '91' }) }) },

  { name: 'svc_e', kind: 'sms', method: 'POST',
    url: 'https://api.example-e.com/otp/generate',
    build: p => ({ headers: H(), body: JSON.stringify({ msisdn: p }) }) },

  { name: 'svc_f', kind: 'sms', method: 'POST',
    url: 'https://example-f.com/api/v1/otp',
    build: p => ({ headers: H(), body: JSON.stringify({ phone: p, action: 'signup' }) }) },

  { name: 'svc_g', kind: 'sms', method: 'GET',
    url: 'https://api.example-g.com/sendotp',
    build: p => ({ headers: H(), query: `?phone=${encodeURIComponent(p)}` }) },

  { name: 'svc_h', kind: 'sms', method: 'POST',
    url: 'https://example-h.io/auth/otp/request',
    build: p => ({ headers: H(), body: JSON.stringify({ mobile: p }) }) },

  { name: 'svc_i', kind: 'sms', method: 'POST',
    url: 'https://api.example-i.com/v3/otp/send',
    build: p => ({ headers: H(), body: JSON.stringify({ contact: p }) }) },

  { name: 'svc_j', kind: 'sms', method: 'POST',
    url: 'https://example-j.com/api/send-otp',
    build: p => ({ headers: H(), body: JSON.stringify({ number: p }) }) },

  { name: 'svc_k', kind: 'sms', method: 'POST',
    url: 'https://api.example-k.in/otp',
    build: p => ({ headers: H(), body: JSON.stringify({ phone: p, resend: true }) }) },

  { name: 'svc_l', kind: 'sms', method: 'POST',
    url: 'https://example-l.com/api/auth/otp',
    build: p => ({ headers: H(), body: JSON.stringify({ mobileNumber: p }) }) },

  { name: 'call_a', kind: 'call', method: 'POST',
    url: 'https://api.example-m.com/voice/otp',
    build: p => ({ headers: H(), body: JSON.stringify({ phone: p, channel: 'voice' }) }) },

  { name: 'call_b', kind: 'call', method: 'GET',
    url: 'https://example-n.com/api/call-otp',
    build: p => ({ headers: H(), query: `?mobile=${encodeURIComponent(p)}` }) },

  { name: 'call_c', kind: 'call', method: 'POST',
    url: 'https://api.example-o.in/otp/call',
    build: p => ({ headers: H(), body: JSON.stringify({ msisdn: p }) }) }
];

module.exports = { PROVIDERS };