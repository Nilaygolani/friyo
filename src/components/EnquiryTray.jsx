import { ClipboardList, MessageCircle, Trash2, X } from 'lucide-react';
import { buildTrayEnquiryMessage } from '../config/whatsapp';

export default function EnquiryTray({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearAll,
  onEnquiryClick,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="tray-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Friyo Enquiry Tray"
    >
      <div className="tray-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="tray-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ClipboardList size={20} style={{ color: 'var(--gold-400)' }} />
            <div>
              <h3>Enquiry Tray ({items.length})</h3>
              <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.72)' }}>
                Shortlist items &amp; send one combined WhatsApp enquiry
              </span>
            </div>
          </div>

          <button
            type="button"
            className="modal-close"
            style={{ position: 'static' }}
            onClick={onClose}
            aria-label="Close Enquiry Tray"
          >
            <X size={18} />
          </button>
        </div>

        <div className="tray-body">
          {items.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem 1rem' }}>
              <h4>Your Enquiry Tray is empty</h4>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>
                Tap <strong>+ Tray</strong> on any product card or inside the
                Yield Lab to shortlist multiple items together.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productName}-${item.flavour}`}
                className="tray-item"
              >
                <div>
                  <strong>{item.productName}</strong>
                  <span>{item.flavour || 'Standard Flavour'}</span>
                </div>

                <button
                  type="button"
                  className="tray-remove"
                  onClick={() => onRemoveItem(item.productName, item.flavour)}
                  aria-label={`Remove ${item.productName}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="tray-footer">
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => onEnquiryClick(buildTrayEnquiryMessage(items))}
          >
            <MessageCircle size={18} />
            {items.length > 0
              ? `Enquiry Now (${items.length} Items) on WhatsApp`
              : 'Chat with Friyo on WhatsApp'}
          </button>

          {items.length > 0 && (
            <button
              type="button"
              className="btn btn-outline-brown"
              style={{ width: '100%' }}
              onClick={onClearAll}
            >
              Clear Shortlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
