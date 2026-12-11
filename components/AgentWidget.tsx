import Script from "next/script";

/**
 * The site's chat and voice agent (ElevenLabs Conversational AI). It answers
 * owners' questions about desks and points them to the review. Off until
 * NEXT_PUBLIC_ELEVENLABS_AGENT_ID is set in Vercel, so nothing loads by default.
 */
const AGENT_ID = (process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID ?? "").trim();

export function AgentWidget() {
  if (!/^[A-Za-z0-9_-]{8,}$/.test(AGENT_ID)) return null;
  return (
    <>
      {/* @ts-expect-error custom element from the ElevenLabs embed */}
      <elevenlabs-convai agent-id={AGENT_ID} />
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="lazyOnload" />
    </>
  );
}
