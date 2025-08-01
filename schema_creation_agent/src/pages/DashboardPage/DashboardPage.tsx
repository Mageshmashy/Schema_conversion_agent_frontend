import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar'; 
import type { ConversionInputMethod } from '../../../types'; 
import './DashboardPage.css';


const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ConversionInputMethod | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [pasteStatus, setPasteStatus] = useState<'idle' | 'success'>('idle');
  const [connectStatus, setConnectStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [ddlText, setDdlText] = useState<string>('');

  const [dbHost, setDbHost] = useState<string>('');
  const [dbPort, setDbPort] = useState<string>('');
  const [dbUsername, setDbUsername] = useState<string>('');
  const [dbPassword, setDbPassword] = useState<string>('');
  const [dbName, setDbName] = useState<string>('');
  
  const [sourcePlatform, setSourcePlatform] = useState<string>('');
  const [targetPlatform, setTargetPlatform] = useState<string>('');
  const [conversionRules, setConversionRules] = useState<string>('');


  
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const allowedExtensions = ['.sql', '.ddl', '.txt'];
      const isValidFile = allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext));

      if (isValidFile) {
        setUploadStatus('success');
        setPasteStatus('idle'); // Clear other statuses
        setConnectStatus('idle'); // Clear other statuses
        console.log('File selected:', file.name);
      } else {
        setUploadStatus('error');
        setPasteStatus('idle'); // Clear other statuses
        setConnectStatus('idle'); // Clear other statuses
        console.error('Unsupported file type. Please upload a .sql, .ddl, or .txt file.');
      }
      event.target.value = ''; // Reset input to allow selecting same file again
    } else {
    
      setUploadStatus('idle');
    }
  }, []);

  const handlePasteDDL = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDdlText(e.target.value);
    if (e.target.value.trim().length > 0) {
      setPasteStatus('success');
      setUploadStatus('idle'); // Clear other statuses
      setConnectStatus('idle'); // Clear other statuses
    } else {
      setPasteStatus('idle');
    }
  }, []);

  const handleConnectDB = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (sourcePlatform && targetPlatform && dbHost && dbPort && dbUsername && dbPassword && dbName) {
      setConnectStatus('success');
      setUploadStatus('idle'); // Clear other statuses
      setPasteStatus('idle'); // Clear other statuses
      console.log('Attempting to connect to DB:', { sourcePlatform, targetPlatform, dbHost, dbPort, dbUsername, dbName });
    } else {
      setConnectStatus('error');
      setConversionRules(''); 
    }
  }, [dbHost, dbPort, dbUsername, dbPassword, dbName]);

  // Handler for setting active tab from buttons
  const handleTabClick = (tabName: ConversionInputMethod) => {
    // Reset all status messages and form fields when switching tabs
    setUploadStatus('idle');
    setPasteStatus('idle');
    setConnectStatus('idle');
    setDdlText('');
    setDbHost(''); setDbPort(''); setDbUsername(''); setDbPassword(''); setDbName('');
    setSourcePlatform('');
    setTargetPlatform('');
    setActiveTab(tabName);
    setConversionRules('');
  };

  // Handler to go back to selection view
  const handleBackToSelection = () => {
    setActiveTab(null);
    setUploadStatus('idle');
    setPasteStatus('idle');
    setConnectStatus('idle');
    setDdlText('');
    setDbHost(''); setDbPort(''); setDbUsername(''); setDbPassword(''); setDbName('');
    setSourcePlatform('');
    setTargetPlatform('');
    setConversionRules('');
  };
  const handleQuickAction = (action: 'preview' | 'validate') => {
    if (ddlText.trim().length === 0) {
      alert('Please paste DDL content first.');
      return;
    }
    if (action === 'preview') {
      alert('Simulating Preview Schema for the pasted DDL.');
      // In a real app, send ddlText to backend for preview
    } else if (action === 'validate') {
      alert('Simulating Validate Syntax for the pasted DDL.');
      // In a real app, send ddlText to backend for validation
    }
  };

  const isConversionReady =
    (activeTab === 'upload' && uploadStatus === 'success') ||
    (activeTab === 'paste' && ddlText.trim().length > 0 && pasteStatus === 'success') ||
    (activeTab === 'connect' && sourcePlatform && targetPlatform && connectStatus === 'success');

  const startConversion = () => {
    if (isConversionReady) {
      navigate('/workflow');
    }
  };
  

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <header className="dashboard-header">
          <h1>Schema Conversion Dashboard</h1>
          <button className="new-conversion-btn">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M19 11h-6V5h-2v6H5v2h6v6h2v-6h6z"></path></svg>
            New Conversion
          </button>
        </header>

        <section className="card input-configuration-section">
          <h2>Input Configuration</h2>
          
                     <div className="platform-selectors-grid">
                      <div className="platform-select-group">
                        <label htmlFor="source-platform">Source Platform</label>
                        <select
                          id="source-platform"
                          value={sourcePlatform}
                          onChange={(e) => setSourcePlatform(e.target.value)}
                          className="platform-select"
                          required
                        >
                          <option value="">Select Source</option>
                          <option value="DB2">DB2</option>
                          <option value="Oracle">Oracle</option>
                          <option value="SQL Server">SQL Server</option>
                          <option value="PostgreSQL">PostgreSQL</option>
                        </select>
                      </div>

                      <div className="platform-select-group">
                        <label htmlFor="target-platform">Target Platform</label>
                        <select
                          id="target-platform"
                          value={targetPlatform}
                          onChange={(e) => setTargetPlatform(e.target.value)}
                          className="platform-select"
                          required
                        >
                          <option value="">Select Target</option>
                          <option value="Snowflake">Snowflake</option>
                          <option value="Databricks">Databricks</option>
                          <option value="BigQuery">BigQuery</option>
                          <option value="Azure Synapse">Azure Synapse</option>
                        </select>
                      </div>
                    </div>
          {activeTab === null && (
            <p>Choose how to provide your schema for conversion</p>
          )}

          {/* Show back button when a tab is active */}
          {activeTab !== null && (
  <button
    onClick={handleBackToSelection}
    className="back-btn"
    style={{
      marginBottom: '25px', // Example: Add bottom margin
      padding: '12px 24px',   // Example: Add padding
      backgroundColor: '#4CAF50', // Example: Set background color
      color: 'white',         // Example: Set text color
      border: 'none',         // Example: Remove border
      borderRadius: '8px',    // Example: Set border radius
      cursor: 'pointer',      // Example: Set cursor
      width: 'auto',          // Example: Prevent full width
      alignSelf: 'flex-start' // Example: Align to start in a flex container
    }}
  >
    ← Back to Selection
  </button>
)}
          {/* Main content area with proper structure */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Conditional rendering based on activeTab */}
            {activeTab === null ? (
              // Display the three initial input options
              <div className="input-options" style={{ 
                display: 'flex', 
                gap: '20px', 
                justifyContent: 'space-around',
                flexWrap: 'wrap',
                width: '100%'
              }}>
                <label
                  htmlFor="file-upload-initial"
                  className="input-option upload-option"
                  onClick={() => handleTabClick('upload')}
                  style={{ 
                    flex: '1',
                    minWidth: '200px',
                    maxWidth: '300px',
                    textAlign: 'center',
                    padding: '20px',
                    border: '2px dashed #ccc',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'white'
                  }}
                >
                  <input
                    type="file"
                    id="file-upload-initial"
                    accept=".sql, .ddl, .txt"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                  Upload File
                </label>

                <button
                  className="input-option"
                  onClick={() => handleTabClick('paste')}
                  style={{ 
                    flex: '1',
                    minWidth: '200px',
                    maxWidth: '300px',
                    textAlign: 'center',
                    padding: '20px',
                    border: '2px solid #ccc',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'white'
                  }}
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path d="M19 2H5C3.346 2 2 3.346 2 5v14c0 1.654 1.346 3 3 3h14c1.654 0 3-1.346 3-3V5C22 3.346 20.654 2 19 2zm1 17c0 .551-.449 1-1 1H5c-.551 0-1-.449-1-1V5c0-.551.449-1 1-1h14c.551 0 1 .449 1 1v14z"></path><path d="M7 17h10v2H7zm0-4h10v2H7zm0-4h10v2H7z"></path></svg>
                  Paste DDL
                </button>

                <button
                  className="input-option"
                  onClick={() => handleTabClick('connect')}
                  style={{ 
                    flex: '1',
                    minWidth: '200px',
                    maxWidth: '300px',
                    textAlign: 'center',
                    padding: '20px',
                    border: '2px solid #ccc',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'white'
                  }}
                >
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M13 12.01L14.502 14.502 18 11l-6-9-6 9 3.502 3.502L11 12.01V15c0 1.103.897 2 2 2s2-.897 2-2z"></path></svg>
                  Connect DB
                </button>
              </div>
            ) : (
              // Display only the active tab's content
              <div className="active-tab-content" style={{ width: '100%' }}>
                {activeTab === 'upload' && (
                  <div className="upload-area" style={{ width: '100%' }}>
                    <label 
                      htmlFor="file-upload-detailed" 
                      className="drop-area"
                      style={{
                        display: 'block',
                        width: '100%',
                        minHeight: '200px',
                        border: '2px dashed #ccc',
                        borderRadius: '8px',
                        padding: '40px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        backgroundColor: '#f9f9f9'
                      }}
                    >
                      <input
                        type="file"
                        id="file-upload-detailed"
                        accept=".sql, .ddl, .txt"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M16 16V8h-2.5l-1.5-1.5L9.5 8H7.5V16H16zM15 2H9L7.5 3.5H4c-1.1 0-2 .9-2 2V19c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5.5c0-1.1-.9-2-2-2h-3.5L15 2z"></path></svg>
                        <p style={{ fontSize: '18px', margin: '0' }}>Drop your DDL file here</p>
                        <p style={{ fontSize: '16px', margin: '0' }}>or click to browse</p>
                        <p className="support-info" style={{ fontSize: '14px', color: '#666', margin: '0' }}>Supports: sql, ddl, txt files up to 10MB</p>
                      </div>
                    </label>

                    {/* Supported File Formats section */}
                    <div style={{ 
                      marginTop: '30px', 
                      padding: '20px', 
                      backgroundColor: '#ffffff', 
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px'
                    }}>
                      <h3 style={{ 
                        fontSize: '18px', 
                        margin: '0 0 20px 0', 
                        color: '#333',
                        fontWeight: '600'
                      }}>
                        Supported File Formats
                      </h3>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        gap: '20px',
                        flexWrap: 'wrap'
                      }}>
                        {/* .sql format */}
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          flex: '1',
                          minWidth: '120px'
                        }}>
                          <svg 
                            stroke="currentColor" 
                            fill="currentColor" 
                            strokeWidth="0" 
                            viewBox="0 0 24 24" 
                            height="2.5em" 
                            width="2.5em" 
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ color: '#28a745', marginBottom: '8px' }}
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                          </svg>
                          <span style={{ 
                            fontSize: '16px', 
                            fontWeight: '600',
                            color: '#333'
                          }}>
                            .sql
                          </span>
                        </div>

                        {/* .ddl format */}
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          flex: '1',
                          minWidth: '120px'
                        }}>
                          <svg 
                            stroke="currentColor" 
                            fill="currentColor" 
                            strokeWidth="0" 
                            viewBox="0 0 24 24" 
                            height="2.5em" 
                            width="2.5em" 
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ color: '#28a745', marginBottom: '8px' }}
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                          </svg>
                          <span style={{ 
                            fontSize: '16px', 
                            fontWeight: '600',
                            color: '#333'
                          }}>
                            .ddl
                          </span>
                        </div>

                        {/* .txt format */}
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          flex: '1',
                          minWidth: '120px'
                        }}>
                          <svg 
                            stroke="currentColor" 
                            fill="currentColor" 
                            strokeWidth="0" 
                            viewBox="0 0 24 24" 
                            height="2.5em" 
                            width="2.5em" 
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ color: '#28a745', marginBottom: '8px' }}
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                          </svg>
                          <span style={{ 
                            fontSize: '16px', 
                            fontWeight: '600',
                            color: '#333'
                          }}>
                            .txt
                          </span>
                        </div>
                      </div>
                    </div>

                    {uploadStatus === 'success' && (
                      <p className="status-message success" style={{ color: 'green', marginTop: '15px' }}>File uploaded successfully!</p>
                    )}
                    {uploadStatus === 'error' && (
                      <p className="status-message error" style={{ color: 'red', marginTop: '15px' }}>Error: Only .sql, .ddl, .txt files supported for demo.</p>
                    )}
                  </div>
                )}

                {activeTab === 'paste' && (
                  <div className="paste-area" style={{ width: '100%' }}>
                    <textarea
                      placeholder="Paste your DB2 DDL here..."
                      rows={10}
                      value={ddlText}
                      onChange={handlePasteDDL}
                      style={{
                        width: '100%',
                        minHeight: '200px',
                        padding: '15px',
                        border: '2px solid #ccc',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontFamily: 'monospace',
                        resize: 'vertical'
                      }}
                    ></textarea>
                    {pasteStatus === 'success' && (
                      <p className="status-message success" style={{ color: 'green', marginTop: '10px' }}>DDL pasted successfully!</p>
                    )}
                    <div className="quick-actions-paste card"> {/* Using 'card' for styling */}
                    <h3>Quick Actions</h3>
                    <div className="quick-action-buttons">
                      <button className="quick-action-btn" onClick={() => handleQuickAction('preview')} disabled={ddlText.trim().length === 0}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 13c-3.13 0-5.71-2.54-5.71-5.71S8.87 6.29 12 6.29s5.71 2.54 5.71 5.71S15.13 17.5 12 17.5zm-.01-5.17l-.83.83-2.45-2.45c1.47-1.16 3.24-1.83 5.09-1.83.67 0 1.3-.12 1.89-.35l.93.93c-.88.39-1.84.6-2.83.6-1.57 0-3.04-.6-4.17-1.63zM12 9.29c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5zm0 5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5z"></path></svg>
                        Preview Schema
                      </button>
                      <button className="quick-action-btn" onClick={() => handleQuickAction('validate')} disabled={ddlText.trim().length === 0}>
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.09-.76-1.71-1.06L14 2.01c-.06-.33-.35-.59-.69-.59h-4c-.34 0-.63.26-.69.59L9.13 5.77c-.62.3-1.19.66-1.71 1.06l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.12.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.09.76 1.71 1.06L9.13 21.99c.06.33.35.59.69.59h4c.34 0 .63-.26.69-.59l.27-3.76c.62-.3 1.19-.66 1.71-1.06l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        Validate Syntax
                      </button>
                    </div>
                  </div>
                  </div>
                )}

                {activeTab === 'connect' && (
                  <form onSubmit={handleConnectDB} className="connect-db-form" style={{ width: '100%' }}>
                    
                    <h3>Connect to Source Database</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                      <input
                        type="text"
                        placeholder="Host"
                        value={dbHost}
                        onChange={(e) => setDbHost(e.target.value)}
                        required
                        style={{ padding: '10px', border: '2px solid #ccc', borderRadius: '4px' }}
                      />
                      <input
                        type="text"
                        placeholder="Port"
                        value={dbPort}
                        onChange={(e) => setDbPort(e.target.value)}
                        required
                        style={{ padding: '10px', border: '2px solid #ccc', borderRadius: '4px' }}
                      />
                      <input
                        type="text"
                        placeholder="Username"
                        value={dbUsername}
                        onChange={(e) => setDbUsername(e.target.value)}
                        required
                        style={{ padding: '10px', border: '2px solid #ccc', borderRadius: '4px' }}
                      />
                      <input
                        type="password"
                        placeholder="Password"
                        value={dbPassword}
                        onChange={(e) => setDbPassword(e.target.value)}
                        required
                        style={{ padding: '10px', border: '2px solid #ccc', borderRadius: '4px' }}
                      />
                      <input
                        type="text"
                        placeholder="Database Name"
                        value={dbName}
                        onChange={(e) => setDbName(e.target.value)}
                        required
                        style={{ padding: '10px', border: '2px solid #ccc', borderRadius: '4px', gridColumn: 'span 2' }}
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="connect-btn"
                      style={{
                        padding: '12px 24px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      Connect
                    </button>
                    {connectStatus === 'success' && (
                      <p className="status-message success" style={{ color: 'green', marginTop: '10px' }}>Database connected successfully!</p>
                    )}
                    {connectStatus === 'error' && (
                      <p className="status-message error" style={{ color: 'red', marginTop: '10px' }}>Please fill all connection fields.</p>
                    )}
                  </form>
                )}
              </div>
            )}
          </div>

          <div className="conversion-rules-section card">
            <h3>Conversion Rules / Specific Information</h3>
            <div className="form-group">
              <textarea
                id="conversionRules"
                placeholder="Enter any particular rules or specific information for the conversion process (e.g., 'Convert DATE to TIMESTAMP_NTZ', 'Map USER_ID to CUSTOMER_ID')..."
                rows={6}
                value={conversionRules}
                onChange={(e) => setConversionRules(e.target.value)}
              ></textarea>
            </div>
          </div>

          {/* Start Conversion button - moved outside conditional rendering and always visible */}
          <div className="conversion-action" style={{ 
            marginTop: '30px', 
            display: 'flex',
            justifyContent: 'center',
            width: '100%'
          }}>
            
            <button
              onClick={startConversion}
              disabled={!isConversionReady}
              className="start-conversion-btn"
              style={{
                padding: '15px 40px',
                fontSize: '16px',
                fontWeight: 'bold',
                backgroundColor: isConversionReady ? '#28a745' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: isConversionReady ? 'pointer' : 'not-allowed',
                minWidth: '200px',
                transition: 'background-color 0.3s ease'
              }}
            >
              Start Conversion
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;