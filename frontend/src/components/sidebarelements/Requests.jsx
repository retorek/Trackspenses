// Requests the user sent to the administrators, with their replies.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiMessageSquare, FiPaperclip } from 'react-icons/fi';
import { EmptyState, ErrorState, Loading } from '../ui/PanelState';
import StatusBadge from '../ui/StatusBadge';
import { getFileUrl } from '../../utils';

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    axios
      .get('/api/users/request')
      .then((response) => {
        setRequests(response.data.requests);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  const renderContent = () => {
    if (status === 'loading') return <Loading />;
    if (status === 'error') return <ErrorState>Could not load your requests.</ErrorState>;
    if (requests.length === 0) {
      return (
        <EmptyState icon={FiMessageSquare}>
          <p>You have not sent any request yet.</p>
        </EmptyState>
      );
    }
    return (
      <ul className="requests">
        {requests.map((request) => (
          <li key={request._id} className="request">
            <header className="request-header">
              <h4>{request.title}</h4>
              <StatusBadge status={request.status} />
            </header>
            <p>{request.description}</p>
            {request.response && (
              <p className="request-reply">
                <strong>Reply:</strong> {request.response}
              </p>
            )}
            {request.file && (
              <a
                className="btn btn-outline btn-small"
                href={getFileUrl(request.file)}
                target="_blank"
                rel="noreferrer"
              >
                <FiPaperclip /> Open attachment
              </a>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="card panel">
      <h3 className="card-title">
        <FiMessageSquare /> My requests
      </h3>
      {renderContent()}
      <p className="panel-footer">
        <Link to="/contactus">Send a new request</Link>
      </p>
    </section>
  );
}
