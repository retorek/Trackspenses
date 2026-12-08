// Coloured label for the status of a request.
import React from 'react';

const styles = {
  pending: 'badge-warning',
  'in-progress': '',
  resolved: 'badge-neutral',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${styles[status] || ''}`}>{status.replace('-', ' ')}</span>;
}
