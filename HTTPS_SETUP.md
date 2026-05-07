# LAN Voice Call - HTTPS Setup Complete ✅

## Server is Running

Your secure signaling server is now live on HTTPS:

```
https://localhost:3000      (on your PC)
https://10.45.163.122:3000  (on your LAN)
```

## How to Use

### Step 1: Access the App
- **On your PC**: Open `https://localhost:3000` in a browser
- **On your friend's PC**: Open `https://10.45.163.122:3000` in a browser

### Step 2: Handle the Security Warning
You will see: **"Your connection is not secure"**

This is because the certificate is self-signed. It's safe on your LAN.

**Click:**
1. Advanced
2. "Proceed to https://10.45.163.122:3000" (or continue)

### Step 3: Grant Microphone Access
- Browser will ask: **"Allow microphone?"**
- Click **"Allow"**
- The app now says **"Not connected"** with a grey dot

### Step 4: Join the Network
- Enter your **name** in the text box
- Click **Join**
- Status changes to green dot: **"Joined as [your name]"**

### Step 5: Place a Call
- Your name should appear in both browsers' user lists
- Click on the other user's name to **call**
- They will see an **incoming call overlay**
- They click **Accept**
- Audio connection is established

### Step 6: End the Call
- Click **End Call** button
- Status returns to "Joined as [name]"

---

## Troubleshooting

### "Microphone access denied"
- You clicked "Block" instead of "Allow"
- Go to browser settings → Permissions → Microphone → Allow this site
- Refresh the page and try again

### "Not secure" warning won't go away
- This is normal for self-signed certificates on LAN
- The connection is still encrypted and safe on your local network
- Always click "Proceed" / "Advanced"

### Can't connect to friend's device
- Make sure both devices are on the **same WiFi / LAN**
- Verify you can ping their IP: `ping 10.45.163.122`
- Make sure your Windows Firewall allows Node.js on port 3000
- Or temporarily disable the firewall to test

### Audio not working after connecting
- Check browser console for errors (F12 → Console)
- Make sure mics are not muted on either device
- Check Windows Sound settings to verify mic is enabled
- Try refreshing the page and re-joining

---

## Commands

```bash
# Start the server (keep it running while calling)
npm start

# If you need to regenerate certificates (don't do this unless told)
npm run setup
```

---

## What's Happening

1. **Signaling**: Your PC is the signaling server (on HTTPS now)
2. **Media**: Audio is **direct peer-to-peer** via WebRTC
3. **Network**: All data stays on your LAN, no internet required

The signaling server only exchanges connection info (offers, answers, ICE candidates). The actual audio never flows through the server.

---

## Important Notes

- Keep the server running with `npm start`
- Both devices must be on the same LAN
- If using over internet (not just LAN), the self-signed cert won't work properly — contact support for production setup

Enjoy your LAN voice calls! 🎙️
