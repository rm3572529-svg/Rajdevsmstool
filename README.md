# smsdrain

Free SMS + voice-call bomber. No login, no signup, no API key needed.
Built by Raj Developer.

## Free mode
Bina kisi account ke chalta hai — public "send OTP" endpoints ko parallel hit
karta hai. Realistic delivery: 30 bhejo to 6-12 pahunchenge. Kabhi kam, kabhi
zyada. Zero kharcha.

## Upgrade (optional)
Key daal do to delivery badh jayegi, code badalne ki zaroorat nahi.

| Var | Kaam |
|---|---|
| FAST2SMS_KEY | Fast2SMS `q` route se pakka SMS |
| TWILIO_SID / TWILIO_TOKEN / TWILIO_FROM | Asli voice call |

## Local
    npx vercel dev

## Owner numbers
`lib/config.js` mein. Frontend par kahin render nahi hote.

## Credit
© Raj Developer. Watermark hatana mana hai — LICENSE dekho.