import json
import logging
import os
import sqlite3
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from livekit import agents
from livekit.agents import Agent, AgentServer, AgentSession, TurnHandlingOptions
from livekit.plugins import openai, silero

load_dotenv()
logging.basicConfig(level=os.environ.get("LOG_LEVEL", "INFO"))
logger = logging.getLogger("nexa-voice")

DB_PATH = Path(os.environ.get("NIMBUS_DB_PATH", "nimbus.sqlite3"))
SPEECH_BASE_URL = os.environ.get("VOICE_SPEECH_URL", "http://speaches:8000/v1").rstrip("/")
STT_BASE_URL = os.environ.get("VOICE_STT_URL", SPEECH_BASE_URL).rstrip("/")
TTS_BASE_URL = os.environ.get("VOICE_TTS_URL", SPEECH_BASE_URL).rstrip("/")
SPEECH_API_KEY = os.environ.get("VOICE_SPEECH_API_KEY", "local-voice-service")
STT_MODEL = os.environ.get("VOICE_STT_MODEL", "Systran/faster-whisper-small")
TTS_MODEL = os.environ.get(
    "VOICE_TTS_MODEL", "speaches-ai/Kokoro-82M-v1.0-ONNX"
)
TTS_VOICE = os.environ.get("VOICE_TTS_VOICE", "af_heart")
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://ollama:11434").rstrip("/")
OLLAMA_MODEL = os.environ.get("OLLAMA_MODEL", "qwen2.5:3b")


def load_site(site_id):
    with sqlite3.connect(DB_PATH, timeout=10) as connection:
        connection.row_factory = sqlite3.Row
        return connection.execute(
            """
            SELECT s.id, s.name, s.knowledge, s.owner_id, u.status
            FROM sites AS s
            JOIN users AS u ON u.id = s.owner_id
            WHERE s.id = ?
            """,
            (site_id,),
        ).fetchone()


def set_request_status(request_id, status):
    if status not in {"success", "failed"}:
        raise ValueError("Invalid voice request status.")
    with sqlite3.connect(DB_PATH, timeout=10) as connection:
        connection.execute(
            "UPDATE chat_requests SET status = ? WHERE id = ? AND status = 'pending'",
            (status, request_id),
        )


def record_first_response(request_id, created_at):
    created = datetime.fromisoformat(created_at).replace(tzinfo=timezone.utc)
    response_ms = max(0, round((time.time() - created.timestamp()) * 1000, 2))
    with sqlite3.connect(DB_PATH, timeout=10) as connection:
        connection.execute(
            """
            UPDATE chat_requests SET first_response_ms = ?
            WHERE id = ? AND first_response_ms IS NULL
            """,
            (response_ms, request_id),
        )


def get_request_created_at(request_id):
    with sqlite3.connect(DB_PATH, timeout=10) as connection:
        row = connection.execute(
            "SELECT created_at FROM chat_requests WHERE id = ?",
            (request_id,),
        ).fetchone()
    return row[0] if row else None


class BusinessVoiceAssistant(Agent):
    def __init__(self, name, knowledge):
        instructions = (
            f"You are the friendly voice support assistant for {name}. "
            "Use only the business information below. If it does not contain the "
            "answer, say you do not know and offer the business's contact details "
            "only when they are present in that information. Never invent policies, "
            "prices, order statuses, or contact information. Speak in concise, "
            "natural sentences and avoid markdown, emojis, and symbols. Reply in "
            "the visitor's language: English, Urdu, or Roman Urdu. If they mix "
            "English and Urdu, answer bilingually. Preserve business and product "
            "names as written.\n\n"
            f"Business information:\n{knowledge}"
        )
        super().__init__(instructions=instructions)


server = AgentServer()


@server.rtc_session(agent_name=os.environ.get("VOICE_AGENT_NAME", "nexa-voice"))
async def voice_agent(ctx: agents.JobContext):
    try:
        metadata = json.loads(ctx.job.metadata or "{}")
        site_id = str(metadata.get("site_id", ""))
        request_id = str(metadata.get("request_id", ""))
    except (TypeError, ValueError):
        logger.error("Rejected a voice job with invalid session metadata.")
        return

    if not site_id:
        logger.error("Rejected a voice job without a tenant identifier.")
        return
    if not request_id:
        from app import get_site, start_chat_request

        configured_site = get_site(site_id)
        if not configured_site:
            logger.warning("Rejected phone call for unknown site %s.", site_id)
            return
        request_id, _usage, _limit, block_reason = start_chat_request(
            configured_site, f"phone-{uuid.uuid4().hex}"
        )
        if block_reason:
            logger.warning(
                "Rejected phone call for site %s due to account limit: %s.",
                site_id,
                block_reason,
            )
            return

    site = load_site(site_id)
    if not site or site["status"] != "active" or not site["knowledge"].strip():
        set_request_status(request_id, "failed")
        logger.warning("Rejected voice job for unavailable site %s.", site_id)
        return

    first_response_recorded = False
    session = AgentSession(
        stt=openai.STT(
            model=STT_MODEL,
            base_url=STT_BASE_URL,
            api_key=SPEECH_API_KEY,
            detect_language=True,
            use_realtime=False,
        ),
        llm=openai.LLM.with_ollama(
            model=OLLAMA_MODEL,
            base_url=f"{OLLAMA_URL}/v1",
        ),
        tts=openai.TTS(
            model=TTS_MODEL,
            voice=TTS_VOICE,
            base_url=TTS_BASE_URL,
            api_key=SPEECH_API_KEY,
        ),
        vad=silero.VAD.load(),
        turn_handling=TurnHandlingOptions(
            endpointing={"min_delay": 0.35, "max_delay": 0.8},
            interruption={"enabled": True, "mode": "vad"},
        ),
    )

    @session.on("agent_state_changed")
    def on_agent_state_changed(event):
        nonlocal first_response_recorded
        if event.new_state == "speaking" and not first_response_recorded:
            created_at = get_request_created_at(request_id)
            if created_at:
                record_first_response(request_id, created_at)
                first_response_recorded = True

    async def finish_voice_request():
        set_request_status(request_id, "success" if first_response_recorded else "failed")

    ctx.add_shutdown_callback(finish_voice_request)
    ctx.log_context_fields = {"site_id": site_id, "voice_request_id": request_id}
    await session.start(room=ctx.room, agent=BusinessVoiceAssistant(site["name"], site["knowledge"]))
    session.generate_reply(instructions="Greet the caller briefly and ask how you can help.")


if __name__ == "__main__":
    agents.cli.run_app(server)
