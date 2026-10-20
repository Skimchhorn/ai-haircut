# Minimal server — planned

M1 introduces ephemeral pairing and WebSocket signaling. Media uses WebRTC and
does not pass through this application server. TURN may separately relay media.
One camera and one receiver per expiring session; explicit viewer approval,
runtime schemas, token replay checks, and reconnect/end behavior.

M7 may add a server-side image-generation adapter with explicit upload consent.
No database, permanent account, or cloud video storage is needed for v1.
See [architecture](../../docs/architecture.md).

No server is implemented yet.
