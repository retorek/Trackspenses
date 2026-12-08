// Contact page: signed-in users send a request to the administrators.
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiPaperclip, FiSend } from 'react-icons/fi';
import PageLayout from '../components/layouts/PageLayout';
import { useToast } from '../components/ui/Toast';
import { getErrorMessage, getSession } from '../utils';
import '../styles/StaticPages.css';

const emptyForm = { title: '', description: '' };

export default function ContactUsPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [sending, setSending] = useState(false);
  const fileInput = useRef(null);
  const notify = useToast();
  const { isLoggedIn } = getSession();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleClear = () => {
    setFormData(emptyForm);
    setFile(null);
    fileInput.current.value = ''; // a file input can only be reset this way
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Files must be sent as multipart form data
    const body = new FormData();
    body.append('title', formData.title);
    body.append('description', formData.description);
    if (file) body.append('file', file);

    setSending(true);
    try {
      const response = await axios.post('/api/users/request', body);
      notify(response.data.message);
      handleClear();
    } catch (error) {
      notify(getErrorMessage(error, 'Could not send your message. Please try again.'), 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <PageLayout>
      <header className="page-header">
        <div className="container">
          <h1>Get in touch</h1>
          <p>Send us a question or report a problem. Replies appear in your dashboard.</p>
        </div>
      </header>

      <div className="container narrow">
        {!isLoggedIn && (
          <p className="notice">
            Please <Link to="/signin">log in</Link> to send a request.
          </p>
        )}

        <form onSubmit={handleSubmit} className="card form">
          <div className="field">
            <label htmlFor="title">Subject</label>
            <input
              id="title"
              name="title"
              className="input"
              value={formData.title}
              onChange={handleChange}
              placeholder="What is it about?"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="description">Message</label>
            <textarea
              id="description"
              name="description"
              className="input"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your request"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="file">Attachment (optional)</label>
            <label className="file-drop" htmlFor="file">
              <FiPaperclip />
              <span>{file ? file.name : 'Choose a PNG, JPG or PDF file (max 10 MB)'}</span>
            </label>
            <input
              id="file"
              ref={fileInput}
              type="file"
              className="visually-hidden"
              accept=".png,.jpg,.jpeg,.pdf"
              onChange={(event) => setFile(event.target.files[0] || null)}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={handleClear}>
              Clear
            </button>
            <button type="submit" className="btn btn-primary" disabled={!isLoggedIn || sending}>
              <FiSend /> {sending ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </PageLayout>
  );
}
