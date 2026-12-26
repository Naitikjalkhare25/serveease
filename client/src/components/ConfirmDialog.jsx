import Modal from './Modal';
import Button from './Button';
export default function ConfirmDialog({ open, onClose, onConfirm, title = 'Are you sure?', message, confirmText = 'Confirm', danger = true, busy = false }) {
  return (
    <Modal open={open} onClose={onClose} title={title}
      footer={<><Button variant="outline" onClick={onClose} disabled={busy}>Keep it</Button><Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={busy}>{confirmText}</Button></>}>
      <p className="text-sm leading-relaxed text-slate-600">{message}</p>
    </Modal>
  );
}
