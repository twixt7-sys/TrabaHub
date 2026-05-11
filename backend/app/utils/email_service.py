import logging
import smtplib
from email.message import EmailMessage

from app.config import settings

log = logging.getLogger(__name__)


def send_password_reset_code(to_email: str, code: str) -> None:
    body = (
        f"Your TrabaHub password reset code is: {code}\n\n"
        "This code expires in 15 minutes. If you did not request this, ignore this message."
    )
    if not settings.smtp_host:
        log.warning("[TrabaHub] SMTP not configured. Reset code for %s: %s", to_email, code)
        return
    msg = EmailMessage()
    msg["Subject"] = "TrabaHub password reset"
    msg["From"] = settings.smtp_from
    msg["To"] = to_email
    msg.set_content(body)
    with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as smtp:
        smtp.starttls()
        if settings.smtp_user:
            smtp.login(settings.smtp_user, settings.smtp_password)
        smtp.send_message(msg)
