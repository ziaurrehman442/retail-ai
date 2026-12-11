import { Room, RoomEvent, Track } from "livekit-client";

type VoiceCall = {
  stop: () => Promise<void>;
};

export async function startVoiceCall(
  siteId: string,
  apiBase: string,
  container: HTMLElement,
  onStatus: (status: string) => void,
  csrfToken?: string,
): Promise<VoiceCall> {
  onStatus("Connecting...");
  const tokenResponse = await fetch(`${apiBase}/api/voice/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {}),
    },
    body: JSON.stringify({ site_id: siteId }),
  });
  if (!tokenResponse.ok) {
    const body = (await tokenResponse.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || "A voice call could not be started.");
  }
  const { url, token } = (await tokenResponse.json()) as { url: string; token: string };
  if (!url || !token) throw new Error("The voice service returned an invalid session.");

  const room = new Room({ adaptiveStream: true, dynacast: true });
  const audio = document.createElement("audio");
  audio.autoplay = true;
  audio.setAttribute("aria-label", "Voice assistant audio");
  container.appendChild(audio);
  room.on(RoomEvent.TrackSubscribed, (track) => {
    if (track.kind === Track.Kind.Audio) track.attach(audio);
  });
  room.on(RoomEvent.Disconnected, () => onStatus("Call ended"));

  try {
    await room.connect(url, token);
    await room.localParticipant.setMicrophoneEnabled(true);
    onStatus("Listening — speak naturally");
  } catch (error) {
    room.removeAllListeners();
    await room.disconnect();
    audio.remove();
    throw error;
  }

  return {
    stop: async () => {
      room.removeAllListeners();
      await room.disconnect();
      audio.remove();
      onStatus("Call ended");
    },
  };
}
