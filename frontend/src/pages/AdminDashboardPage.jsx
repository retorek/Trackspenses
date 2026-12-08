// Administration: manage users and answer their requests.
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiCheckCircle, FiPaperclip, FiSend } from 'react-icons/fi';
import PageLayout from '../components/layouts/PageLayout';
import Modal from '../components/ui/Modal';
import StatusBadge from '../components/ui/StatusBadge';
import { EmptyState, ErrorState, Loading } from '../components/ui/PanelState';
import { useToast } from '../components/ui/Toast';
import { formatMoney, getErrorMessage, getFileUrl, getSession } from '../utils';
import '../styles/Admin.css';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [selectedUser, setSelectedUser] = useState(null);
  // Reply being typed, one per request: { requestId: text }
  const [replies, setReplies] = useState({});
  const navigate = useNavigate();
  const notify = useToast();
  const { userId } = getSession();

  useEffect(() => {
    const loadAdminData = async () => {
      if (!getSession().isLoggedIn) {
        navigate('/signin', { replace: true });
        return;
      }
      try {
        // The role is checked with the server, not only with the saved token
        const me = await axios.get('/api/users/me');
        if (me.data.user.role !== 'admin') {
          notify('You do not have admin privileges.', 'error');
          navigate('/profilemenupage', { replace: true });
          return;
        }
        const [usersResponse, requestsResponse] = await Promise.all([
          axios.get('/api/admin/users'),
          axios.get('/api/admin/requests'),
        ]);
        setUsers(usersResponse.data.users);
        setRequests(requestsResponse.data.requests);
        setStatus('ready');
      } catch (error) {
        console.error('Error loading the admin dashboard:', error);
        setStatus('error');
      }
    };

    loadAdminData();
  }, [navigate, notify]);

  // action is "add" or "remove"
  const changeRole = async (id, action) => {
    try {
      const response = await axios.put(`/api/admin/users/${action}/${id}`);
      notify(response.data.message);
      const role = action === 'add' ? 'admin' : 'user';
      setUsers((list) => list.map((user) => (user._id === id ? { ...user, role } : user)));
    } catch (error) {
      notify(getErrorMessage(error, 'Could not change the user role.'), 'error');
    }
  };

  const viewUser = async (id) => {
    try {
      const response = await axios.get(`/api/admin/users/${id}`);
      setSelectedUser(response.data.User);
    } catch (error) {
      notify(getErrorMessage(error, 'Could not find the user.'), 'error');
    }
  };

  // Sends a change to a request: { adminResponse } and/or { status }
  const updateRequest = async (requestId, body) => {
    try {
      const response = await axios.put(`/api/admin/requests/${requestId}`, body);
      notify(response.data.message);
      // The server returns the updated request
      setRequests((list) =>
        list.map((request) => (request._id === requestId ? response.data.request : request))
      );
      return true;
    } catch (error) {
      notify(getErrorMessage(error, 'Could not update the request.'), 'error');
      return false;
    }
  };

  const sendReply = async (event, requestId) => {
    event.preventDefault();
    if (await updateRequest(requestId, { adminResponse: replies[requestId] })) {
      setReplies((current) => ({ ...current, [requestId]: '' }));
    }
  };

  const userName = (id) => users.find((user) => user._id === id)?.name || 'Unknown user';

  const renderUsers = () => (
    <section className="card">
      <h2>Users</h2>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user._id} className="user-row">
            <span className="avatar" aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div className="user-info">
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
            <span className={`badge ${user.role === 'admin' ? '' : 'badge-neutral'}`}>
              {user.role}
            </span>
            <div className="user-actions">
              <button type="button" className="btn btn-outline btn-small" onClick={() => viewUser(user._id)}>
                View details
              </button>
              {user.role !== 'admin' && (
                <button type="button" className="btn btn-primary btn-small" onClick={() => changeRole(user._id, 'add')}>
                  Make admin
                </button>
              )}
              {/* Admins cannot remove their own role */}
              {user.role === 'admin' && user._id !== userId && (
                <button type="button" className="btn btn-outline btn-small" onClick={() => changeRole(user._id, 'remove')}>
                  Remove admin
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  const renderRequests = () => (
    <section>
      <h2>User requests</h2>
      {requests.length === 0 ? (
        <EmptyState>
          <p>No requests to answer.</p>
        </EmptyState>
      ) : (
        <div className="admin-requests">
          {requests.map((request) => (
            <article key={request._id} className="card admin-request">
              <header>
                <h3>{request.title}</h3>
                <StatusBadge status={request.status} />
              </header>
              <small className="text-muted">From {userName(request.userId)}</small>
              <p>{request.description}</p>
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
              {request.response && (
                <p className="admin-reply">
                  <strong>Reply:</strong> {request.response}
                </p>
              )}
              <form className="form" onSubmit={(event) => sendReply(event, request._id)}>
                <textarea
                  className="input"
                  placeholder="Write a reply"
                  aria-label={`Reply to ${request.title}`}
                  value={replies[request._id] || ''}
                  onChange={(event) =>
                    setReplies({ ...replies, [request._id]: event.target.value })
                  }
                  required
                />
                <div className="form-actions">
                  {/* Closes the request; a new reply puts it back "in progress" */}
                  {request.status !== 'resolved' && (
                    <button
                      type="button"
                      className="btn btn-outline btn-small"
                      onClick={() => updateRequest(request._id, { status: 'resolved' })}
                    >
                      <FiCheckCircle /> Mark resolved
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary btn-small">
                    <FiSend /> Respond
                  </button>
                </div>
              </form>
            </article>
          ))}
        </div>
      )}
    </section>
  );

  const openRequests = requests.filter((request) => request.status === 'pending').length;

  return (
    <PageLayout>
      <header className="page-header">
        <div className="container">
          <h1>Admin dashboard</h1>
          <p>
            {status === 'ready'
              ? `Users: ${users.length} · Requests waiting for a reply: ${openRequests}`
              : 'Manage users and requests.'}
          </p>
        </div>
      </header>

      <div className="container admin">
        {status === 'loading' && <Loading />}
        {status === 'error' && <ErrorState>Could not load the administration data.</ErrorState>}
        {status === 'ready' && (
          <>
            {renderUsers()}
            {renderRequests()}
          </>
        )}
      </div>

      {selectedUser && (
        <Modal
          title="User details"
          onClose={() => setSelectedUser(null)}
          actions={
            <button type="button" className="btn btn-primary" onClick={() => setSelectedUser(null)}>
              Close
            </button>
          }
        >
          <dl className="details">
            <dt>Name</dt>
            <dd>{selectedUser.name}</dd>
            <dt>Email</dt>
            <dd>{selectedUser.email}</dd>
            <dt>Role</dt>
            <dd>{selectedUser.role}</dd>
            <dt>Balance</dt>
            <dd className="money">{formatMoney(selectedUser.balance)}</dd>
          </dl>
        </Modal>
      )}
    </PageLayout>
  );
}
