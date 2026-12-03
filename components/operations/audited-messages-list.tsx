import type { AuditedMessage } from "@/domain/operations/audited-message";
import { translations } from "@/infrastructure/i18n/translations";
import { formatDateTime } from "@/lib/date-format";

export interface AuditedMessagesListProps {
  readonly messages: readonly AuditedMessage[];
  readonly consumerName?: string;
  readonly providerName?: string;
}

function formatMessageTime(isoString: string): string {
  return formatDateTime(isoString);
}

interface AuditedMessageItemProps {
  readonly message: AuditedMessage;
  readonly consumerName?: string;
  readonly providerName?: string;
}

function AuditedMessageItem({
  message,
  consumerName,
  providerName,
}: AuditedMessageItemProps) {
  const isConsumer = message.senderRole === "consumer";
  const roleLabel = isConsumer
    ? translations.operations.chat.clientRole
    : translations.operations.chat.providerRole;
  const displayName = isConsumer
    ? consumerName ? `${consumerName} (${roleLabel})` : roleLabel
    : providerName ? `${providerName} (${roleLabel})` : roleLabel;

  const testId = isConsumer
    ? "audited-message-consumer"
    : "audited-message-provider";

  return (
    <article
      data-testid={testId}
      aria-label={`Mensaje de ${roleLabel}`}
      className={`flex flex-col gap-1 rounded-lg p-3.5 text-sm transition-all ${
        isConsumer
          ? "bg-brand-secondary/10 border border-brand-secondary/20 mr-6 self-start text-brand-primary"
          : "bg-brand-neutral border border-brand-primary/10 ml-6 self-end text-brand-primary"
      }`}
    >
      <div className="flex items-center justify-between gap-4 text-xs">
        <span className="font-semibold text-brand-secondary">{displayName}</span>
        <time dateTime={message.sentAt} className="text-brand-muted tabular-nums text-[11px]">
          {formatMessageTime(message.sentAt)}
        </time>
      </div>
      <p className="mt-1 whitespace-pre-wrap leading-relaxed">{message.content}</p>
      {message.attachments && message.attachments.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2 pt-2 border-t border-brand-primary/10">
          {message.attachments.map((att) => (
            <a
              key={att.id}
              href={att.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-1 text-xs font-medium text-brand-secondary border border-brand-secondary/20 hover:bg-white transition-colors"
            >
              <svg aria-hidden="true" className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13" />
              </svg>
              <span className="truncate max-w-[150px]">{att.fileName}</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function AuditedMessagesList({
  messages,
  consumerName,
  providerName,
}: AuditedMessagesListProps) {
  if (messages.length === 0) {
    return (
      <div
        data-testid="audited-messages-empty"
        className="rounded-lg border border-dashed border-brand-primary/20 bg-brand-neutral/30 p-8 text-center"
      >
        <p className="text-sm font-medium text-brand-muted">
          {translations.operations.chat.empty}
        </p>
      </div>
    );
  }

  const sortedMessages = [...messages].sort((a, b) => {
    const timeA = new Date(a.sentAt).getTime();
    const timeB = new Date(b.sentAt).getTime();
    return (isNaN(timeA) ? 0 : timeA) - (isNaN(timeB) ? 0 : timeB);
  });

  return (
    <div
      data-testid="audited-messages-list"
      role="feed"
      aria-label="Mensajes de la conversación"
      className="space-y-4 max-h-[60vh] overflow-y-auto p-1"
    >
      {sortedMessages.map((message) => (
        <AuditedMessageItem
          key={message.id}
          message={message}
          consumerName={consumerName}
          providerName={providerName}
        />
      ))}
    </div>
  );
}
