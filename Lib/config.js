// Owner numbers — frontend par kabhi render nahi hote. Server-side only.
const OWNER_NUMBERS = ['7001649119', '8170081466'];
const OWNER_MULTIPLIER = 2;

function normalize(raw) {
  if (!raw) return null;
  let d = String(raw).replace(/\D/g, '');
  if (d.startsWith('0')) d = d.slice(1);
  if (d.length === 10) d = '91' + d;
  if (d.length === 12 && d.startsWith('91')) return d;
  if (d.length >= 11 && d.length <= 15) return d;
  return null;
}

function isOwner(e164) {
  return OWNER_NUMBERS.some(n => e164 === '91' + n || e164 === n);
}

module.exports = { OWNER_NUMBERS, OWNER_MULTIPLIER, normalize, isOwner };
