"use client";

import { Modal } from "@/components/ui/modal";
import type { AuditedConversationResult } from "@/domain/operations/audited-message";
import { translations } from "@/infrastructure/i18n/translations";
import { AuditedMessagesList } from "./audited-messages-list";
import { AuditedChatLoadingState } from "./audited-chat-loading-state";
import { useAuditedChatDialogState } from "./use-audited-chat-dialog-state";

export { AuditedChatLoadingState };

export interface AuditedChatDialogProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly operationId: string;
  readonly consumerName?: string;
  readonly providerName?: string;
  readonly onFetchConversation?: (
    cursor?: string,
  ) => Promise<AuditedConversationResult>;
}

interface ErrorStateProps {
  readonly error: string;
  readonly isForbidden?: boolean;
  readonly onBack: () => void;
  readonly onRetry: () => void;
}

function AuditedChatErrorState({
  error,
  isForbidden = false,
  onBack,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`rounded-lg border p-4 text-center space-y-3 ${
        isForbidden
          ? "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg"
          : "border-brand-danger-line bg-brand-danger-soft text-brand-danger-deep"
      }`}
    >
      <p className="text-sm font-medium">{error}</p>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
            isForbidden
              ? "border border-brand-tertiary bg-white text-brand-tertiary-fg hover:bg-brand-tertiary-soft"
              : "border border-brand-danger-line bg-white text-brand-danger-deep hover:bg-brand-danger-soft"
          }`}
        >
          {translations.operations.chat.close}
        </button>
        {!isForbidden && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-brand-danger-strong px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-danger-deep"
          >
            {translations.operations.chat.retry}
          </button>
        )}
      </div>
    </div>
  );
}

interface SuccessViewProps {
  readonly result: AuditedConversationResult;
  readonly consumerName?: string;
  readonly providerName?: string;
  readonly onClose: () => void;
  readonly onLoadMore: () => void;
  readonly isLoading: boolean;
}

function AuditedChatSuccessView({
  result,
  consumerName,
  providerName,
  onClose,
  onLoadMore,
  isLoading,
}: SuccessViewProps) {
  return (
    <div className="space-y-4">
      {result.sharedConversation && (
        <p className="rounded-lg bg-brand-tertiary-soft p-3 text-sm text-brand-tertiary-fg">
          {translations.operations.chat.sharedConversation}
        </p>
      )}
      <AuditedMessagesList
        messages={result.items}
        consumerName={consumerName}
        providerName={providerName}
      />
      {result.nextCursor && (
        <button type="button" onClick={onLoadMore} disabled={isLoading}
          className="rounded-lg border border-brand-primary/20 px-3 py-1.5 text-sm font-medium disabled:opacity-50">
          {isLoading ? translations.operations.chat.loading : translations.operations.chat.loadMore}
        </button>
      )}
      <div className="flex items-center justify-between pt-3 border-t border-brand-primary/10 text-xs text-brand-muted">
        <span role="status" aria-live="polite">
          {translations.operations.chat.loadedMessages}: {result.items.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-brand-primary/20 px-3 py-1.5 text-xs font-medium text-brand-primary hover:bg-brand-neutral"
        >
          {translations.operations.chat.close}
        </button>
      </div>
    </div>
  );
}

export function AuditedChatDialog({
  isOpen,
  onClose,
  consumerName,
  providerName,
  onFetchConversation,
}: AuditedChatDialogProps) {
  const {
    isLoading,
    error,
    isForbidden,
    conversationResult,
    handleClose,
    handleLoadMore,
    handleRetry,
  } = useAuditedChatDialogState({ isOpen, onClose, onFetchConversation });

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={translations.operations.chat.dialogTitle}
      className="max-w-2xl"
    >
      <div className="space-y-5">
        {isLoading && !conversationResult && <AuditedChatLoadingState />}
        {error && !isLoading && (
          <AuditedChatErrorState
            error={error}
            isForbidden={isForbidden}
            onBack={handleClose}
            onRetry={handleRetry}
          />
        )}
        {conversationResult && (
          <AuditedChatSuccessView
            result={conversationResult}
            consumerName={consumerName}
            providerName={providerName}
            onClose={handleClose}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
          />
        )}
      </div>
    </Modal>
  );
}
