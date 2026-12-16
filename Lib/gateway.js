const F2S_URL = 'https://www.fast2sms.com/dev/bulkV2';
const TWILIO_BASE = 'https://api.twilio.com/2010-04-01/Accounts';

const smsConfigured = () => Boolean(process.env.FAST2SMS_KEY);

async function sendGatewaySms(e164, text) {
  const key = process.env.FAST2SMS_KEY;
  if (!key) throw new Error('FAST2SMS_KEY missing');
  const r = await fetch(F2S_URL, {
    method: 'POST',
    headers: { authorization: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ route: 'q', message: text, numbers: e164.replace(/^91/, ''), flash: 0 })
  });
  if (!r.ok) throw new Error('fast2sms ' + r.status);
  const j = await r.json().catch(() => ({}));
  if (j.return === false) throw new Error('fast2sms rejected');
}

const callConfigured = () =>
  Boolean(process.env.TWILIO_SID && process.env.TWILIO_TOKEN && process.env.TWILIO_FROM);

async function placeCall(e164) {
  const sid = process.env.TWILIO_SID;
  const tok = process.env.TWILIO_TOKEN;
  const from = process.env.TWILIO_FROM;
  if (!callConfigured()) throw new Error('twilio not configured');
  const twiml = '<Response><Say voice="alice">Your verification code is 4 2 4 2. Goodbye.</Say></Response>';
  const body = new URLSearchParams({ To: '+' + e164, From: from, Twiml: twiml });
  const r = await fetch(`${TWILIO_BASE}/${sid}/Calls.json`, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${sid}:${tok}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body
  });
  if (!r.ok) throw new Error('twilio ' + r.status);
}

module.exports = { sendGatewaySms, placeCall, smsConfigured, callConfigured };