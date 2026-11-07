# Minimal server — planned

M2 introduces ephemeral pairing and WebSocket signaling. Media uses WebRTC and
does not pass through this application server. TURN may separately relay media.
One camera and one receiver per expiring session; explicit viewer approval,
runtime schemas, token replay checks, and reconnect/end behavior.

M3 may add a server-side image-generation adapter with explicit upload consent
for the four supported style previews.
No database, permanent account, or cloud video storage is needed for v1.
See [architecture](../../docs/architecture.md).

No server is implemented yet.
