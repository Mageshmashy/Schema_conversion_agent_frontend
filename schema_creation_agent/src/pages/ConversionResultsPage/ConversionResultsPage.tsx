// src/pages/ConversionResultsPage/ConversionResultsPage.tsx
import React from 'react';
import Sidebar from '../../components/Sidebar'; // FIX: Corrected path
import './ConversionResultsPage.css';

const ConversionResultsPage: React.FC = () => {
  const handleDownload = (type: string) => {
    // Simulate file download
    const dummyContent = `This is a dummy ${type} file content for demo purposes.`;
    const filename = `dummy_${type.toLowerCase().replace(' ', '_')}.txt`;
    const element = document.createElement('a');
    const file = new Blob([dummyContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element); // Required for Firefox
    element.click();
    document.body.removeChild(element); // Clean up
  };

  return (
    <div className="results-container">
      <Sidebar /> {/* This line is crucial for the sidebar layout */}
      <div className="main-content"> {/* This div encapsulates the main content */}
        <header className="results-header">
          <h1>Conversion Results</h1>
        </header>

        <section className="card conversion-summary-section">
          <div className="section-header">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>
            <h2>Schema transformation completed successfully</h2>
          </div>

          <div className="summary-grid">
            <div className="summary-item">
              <span>1</span>
              <p>Tables Converted</p>
            </div>
            <div className="summary-item">
              <span>8</span>
              <p>Columns Mapped</p>
            </div>
            <div className="summary-item">
              <span>4</span>
              <p>Constraints Applied</p>
            </div>
            <div className="summary-item">
              <span>1</span>
              <p>Optimizations</p>
            </div>
          </div>

          <div className="validation-score">
            <h3>Validation Score</h3>
            <div className="score-bar">
              <div className="score-fill" style={{ width: '100%' }}>100%</div>
            </div>
            <div className="validation-details">
              <p><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg> Syntax Validation</p>
              <p><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg> Data Type Compatibility</p>
              <p><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg> Performance Optimization</p>
            </div>
          </div>
        </section>

        <div className="results-actions-and-ddl">
          <div className="quick-actions card">
            <h3>Quick Actions</h3>
            <button onClick={() => handleDownload('Snowflake DDL')}>
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"></path></svg>
              Download Snowflake DDL
            </button>
            <button onClick={() => handleDownload('Report')}>
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M19 4H5c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm-1 9h-4v4h-2v-4H6v-2h4V7h2v4h4v2z"></path></svg>
              Generate Report
            </button>
            <button onClick={() => handleDownload('Migration Scripts')}>
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-7L9.414 3H10zm6 11h-4v-2h4v2zm0 4h-4v-2h4v2zm-6-4H7v-2h3v2z"></path></svg>
              View Migration Scripts
            </button>
          </div>

          <div className="conversion-time-panel card">
            <h3>Conversion Time</h3>
            <p className="time-value">0m 0s</p>
            <p className="total-processing">Total Processing Time</p>
          </div>

          <div className="generated-ddl-panel card">
            <h3>Generated Snowflake DDL</h3>
            <div className="ddl-code-block">
              <pre><code>
{`-- Generated by Schema Conversion Agent
-- Conversion Time: 2025-07-30TXX:XX:XXZ
-- Source: DB2 Schema
-- Target: Snowflake

-- Example DDL for demo purposes
CREATE SCHEMA IF NOT EXISTS DEMO_SCHEMA;

CREATE TABLE DEMO_SCHEMA.CUSTOMER (
    CUSTOMER_ID VARCHAR(50) PRIMARY KEY COMMENT 'Unique identifier for the customer',
    FIRST_NAME VARCHAR(100) NOT NULL COMMENT 'Customer''s first name',
    LAST_NAME VARCHAR(100) NOT NULL COMMENT 'Customer''s last name',
    EMAIL VARCHAR(150) UNIQUE COMMENT 'Customer''s email address',
    PHONE_NUMBER VARCHAR(20) COMMENT 'Customer''s phone number',
    ADDRESS VARCHAR(255) COMMENT 'Customer''s address',
    CITY VARCHAR(100) COMMENT 'City of the customer',
    STATE VARCHAR(100) COMMENT 'State of the customer',
    POSTAL_CODE VARCHAR(10) COMMENT 'Postal code of the customer',
    COUNTRY VARCHAR(100) DEFAULT 'USA' COMMENT 'Country of the customer',
    CREATED_AT TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP() COMMENT 'Timestamp when the record was created'
);

CREATE TABLE DEMO_SCHEMA.ORDERS (
    ORDER_ID VARCHAR(50) PRIMARY KEY COMMENT 'Unique identifier for the order',
    CUSTOMER_ID VARCHAR(50) NOT NULL COMMENT 'Foreign key to CUSTOMER table',
    ORDER_DATE TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP() COMMENT 'Date and time of the order',
    TOTAL_AMOUNT DECIMAL(10, 2) NOT NULL COMMENT 'Total amount of the order',
    ORDER_STATUS VARCHAR(50) DEFAULT 'PENDING' COMMENT 'Current status of the order',
    CONSTRAINT FK_CUSTOMER FOREIGN KEY (CUSTOMER_ID) REFERENCES DEMO_SCHEMA.CUSTOMER(CUSTOMER_ID)
);

-- Additional example: Index equivalent in Snowflake (clustering key/search optimization)
ALTER TABLE DEMO_SCHEMA.ORDERS CLUSTER BY (ORDER_DATE);
`}
              </code></pre>
            </div>
            <div className="ddl-actions">
              <button>Copy All</button>
              <button>Full Screen</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionResultsPage;