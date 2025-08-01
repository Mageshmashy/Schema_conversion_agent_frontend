// src/pages/WorkflowStatusPage/WorkflowStatusPage.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar'; // FIX: Corrected path
import type { WorkflowStatus } from '../../../types';
import './WorkflowStatusPage.css';

const WorkflowStatusPage: React.FC = () => {
  const navigate = useNavigate();
  const [workflowStatus, setWorkflowStatus] = useState<WorkflowStatus>({
    apiSpecBuilder: 'completed', // Already completed as per screenshot
    mapping: 'pending',
    flowBuilder: 'pending',
  });
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number | null>(null);

  useEffect(() => {
    // Simulate mapping phase
    if (workflowStatus.mapping === 'pending') {
      const mappingTimer = setTimeout(() => {
        setWorkflowStatus((prev: WorkflowStatus) => ({ ...prev, mapping: 'in-progress' }));
        setEstimatedTimeRemaining(8); // Start time for mapping
      }, 1000); // Start mapping after 1 second

      return () => clearTimeout(mappingTimer);
    }

    if (workflowStatus.mapping === 'in-progress' && estimatedTimeRemaining !== null) {
      const countdown = setInterval(() => {
        setEstimatedTimeRemaining((prev: number | null) => {
          if (prev === null || prev <= 1) {
            clearInterval(countdown);
            setWorkflowStatus((prev: WorkflowStatus) => ({ ...prev, mapping: 'completed' }));
            setEstimatedTimeRemaining(null); // Clear time once completed
            return null;
          }
          return prev - 1;
        });
      }, 1000); // Update every second

      return () => clearInterval(countdown);
    }
  }, [workflowStatus.mapping, estimatedTimeRemaining]);

  useEffect(() => {
    // Simulate flow-builder phase after mapping is completed
    if (workflowStatus.mapping === 'completed' && workflowStatus.flowBuilder === 'pending') {
      const flowBuilderTimer = setTimeout(() => {
        setWorkflowStatus((prev: WorkflowStatus) => ({ ...prev, flowBuilder: 'in-progress' }));
      }, 1000); // Start flow-builder after mapping completes + 1 second delay

      return () => clearTimeout(flowBuilderTimer);
    }

    if (workflowStatus.flowBuilder === 'in-progress') {
      const completeFlowBuilder = setTimeout(() => {
        setWorkflowStatus((prev: WorkflowStatus) => ({ ...prev, flowBuilder: 'completed' }));
      }, 3000); // Flow builder completes after 3 seconds in progress

      return () => clearTimeout(completeFlowBuilder);
    }
  }, [workflowStatus.mapping, workflowStatus.flowBuilder]);

  const allTasksCompleted =
    workflowStatus.apiSpecBuilder === 'completed' &&
    workflowStatus.mapping === 'completed' &&
    workflowStatus.flowBuilder === 'completed';

  const getStatusText = (status: 'completed' | 'in-progress' | 'pending') => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'pending': return 'Pending';
      default: return '';
    }
  };

  const getStatusColorClass = (status: 'completed' | 'in-progress' | 'pending') => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-in-progress';
      case 'pending': return 'status-pending';
      default: return '';
    }
  };

  const handleNext = () => {
    if (allTasksCompleted) {
      navigate('/results');
    }
  };

  const handlePrev = () => {
    navigate('/dashboard');
  };

  return (
    <div className="workflow-container">
      <Sidebar />
      <div className="main-content">
        <header className="workflow-header">
          <h1>Schema Conversion Agent converting from source to target</h1>
         
        </header>

        <div className="workflow-layout">
          <div className="generated-code-panel card">
            <h2>Excecution History</h2> 
            <div className="code-content">
              <p className="no-file-selected">No file selected or available.</p>
            </div>
             <div className="code-actions">
                   
                   <input type="text" placeholder="Add comments..." />
                   <button className="submit-comment-btn">Submit Comment</button>
                  </div>
          </div>

          <div className="workflow-status-panel card">
            <h2>Workflow Status</h2>
            <div className="status-item">
              <div className={`status-icon ${getStatusColorClass(workflowStatus.apiSpecBuilder)}`}>
                {workflowStatus.apiSpecBuilder === 'completed' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>}
                {workflowStatus.apiSpecBuilder === 'in-progress' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2.291c3.15-.84 6.195.918 7.373 3.513.774 1.704.804 3.541.085 5.267l1.791.75c.917-2.223.805-4.805-.395-6.86C19.168 3.033 15.688 1.101 12 2.01zm8.332 10.966c-.774 1.704-.804 3.54-.085 5.267l-1.791.75c-.917-2.223-.805-4.805.395-6.86l1.481.843zM12 20v1.709c-3.15.84-6.195-.918-7.373-3.513-.774-1.704-.804-3.541-.085-5.267l-1.791-.75c-.917 2.223-.805 4.805.395 6.86C4.832 20.967 8.312 22.899 12 21.99zM3.668 9.034c.774-1.704.804-3.54.085-5.267l1.791-.75c.917 2.223.805 4.805-.395 6.86L3.668 9.034z"></path></svg>}
                  </div>
                  <div className="status-details">
                    <span className="status-title">Source Analysis Agent:</span>
                    <span className="status-text">{getStatusText(workflowStatus.apiSpecBuilder)}</span>
                    <p className="status-description">Performs comprehensive analysis to assess conversion complexity and gather intelligence</p>
                    {workflowStatus.apiSpecBuilder === 'in-progress' && (
                      <p className="estimated-time">Estimated time remaining: Calculating...</p>
                    )}
                    {workflowStatus.apiSpecBuilder === 'completed' && (
                      <p className="estimated-time">Estimated time remaining: Completed</p>
                    )}
                    <div className="progress-bar-container">
                      <div className={`progress-bar ${workflowStatus.apiSpecBuilder === 'completed' ? 'full-width' : ''}`}></div>
                    </div>
                   
                  </div>
                </div>
                

                <div className="status-item">
                  <div className={`status-icon ${getStatusColorClass(workflowStatus.mapping)}`}>
                    {workflowStatus.mapping === 'completed' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>}
                    {workflowStatus.mapping === 'in-progress' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2.291c3.15-.84 6.195.918 7.373 3.513.774 1.704.804 3.541.085 5.267l1.791.75c.917-2.223.805-4.805-.395-6.86C19.168 3.033 15.688 1.101 12 2.01zm8.332 10.966c-.774 1.704-.804 3.54-.085 5.267l-1.791.75c-.917-2.223-.805-4.805.395-6.86l1.481.843zM12 20v1.709c-3.15.84-6.195-.918-7.373-3.513-.774-1.704-.804-3.541-.085-5.267l-1.791-.75c-.917 2.223-.805 4.805.395 6.86C4.832 20.967 8.312 22.899 12 21.99zM3.668 9.034c.774-1.704.804-3.54.085-5.267l1.791-.75c.917 2.223.805 4.805-.395 6.86L3.668 9.034z"></path></svg>}
                  </div>
                  <div className="status-details">
                    <span className="status-title">Schema Mapping Agent:</span>
                    <span className="status-text">{getStatusText(workflowStatus.mapping)}</span>
                    <p className="status-description">Intelligent Conversion Engine & Data Transformation Specialist</p>
                    {workflowStatus.mapping === 'in-progress' && estimatedTimeRemaining !== null && (
                      <p className="estimated-time">Estimated time remaining: {estimatedTimeRemaining} minutes</p>
                    )}
                    {workflowStatus.mapping === 'completed' && (
                      <p className="estimated-time">Estimated time remaining: Completed</p>
                    )}
                    {workflowStatus.mapping === 'pending' && (
                      <p className="estimated-time">Estimated time remaining: Not started</p>
                    )}
                    <div className="progress-bar-container">
                      <div className={`progress-bar ${workflowStatus.mapping === 'completed' ? 'full-width' : ''} ${workflowStatus.mapping === 'in-progress' ? 'in-progress-fill' : ''}`}></div>
                    </div>
                  </div>
                </div>
                <div className="status-item">
                  <div className={`status-icon ${getStatusColorClass(workflowStatus.mapping)}`}>
                    {workflowStatus.mapping === 'completed' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>}
                    {workflowStatus.mapping === 'in-progress' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2.291c3.15-.84 6.195.918 7.373 3.513.774 1.704.804 3.541.085 5.267l1.791.75c.917-2.223.805-4.805-.395-6.86C19.168 3.033 15.688 1.101 12 2.01zm8.332 10.966c-.774 1.704-.804 3.54-.085 5.267l-1.791.75c-.917-2.223-.805-4.805.395-6.86l1.481.843zM12 20v1.709c-3.15.84-6.195-.918-7.373-3.513-.774-1.704-.804-3.541-.085-5.267l-1.791-.75c-.917 2.223-.805 4.805.395 6.86C4.832 20.967 8.312 22.899 12 21.99zM3.668 9.034c.774-1.704.804-3.54.085-5.267l1.791-.75c.917 2.223.805 4.805-.395 6.86L3.668 9.034z"></path></svg>}
                  </div>
                  <div className="status-details">
                    <span className="status-title">Optimization Agent:</span>
                    <span className="status-text">{getStatusText(workflowStatus.mapping)}</span>
                    <p className="status-description">Performance Enhancer & Cost Optimizer</p>
                    {workflowStatus.mapping === 'in-progress' && estimatedTimeRemaining !== null && (
                      <p className="estimated-time">Estimated time remaining: {estimatedTimeRemaining} minutes</p>
                    )}
                    {workflowStatus.mapping === 'completed' && (
                      <p className="estimated-time">Estimated time remaining: Completed</p>
                    )}
                    {workflowStatus.mapping === 'pending' && (
                      <p className="estimated-time">Estimated time remaining: Not started</p>
                    )}
                    <div className="progress-bar-container">
                      <div className={`progress-bar ${workflowStatus.mapping === 'completed' ? 'full-width' : ''} ${workflowStatus.mapping === 'in-progress' ? 'in-progress-fill' : ''}`}></div>
                    </div>
                  </div>
                </div>
                <div className="status-item">
                  <div className={`status-icon ${getStatusColorClass(workflowStatus.mapping)}`}>
                    {workflowStatus.mapping === 'completed' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>}
                    {workflowStatus.mapping === 'in-progress' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2.291c3.15-.84 6.195.918 7.373 3.513.774 1.704.804 3.541.085 5.267l1.791.75c.917-2.223.805-4.805-.395-6.86C19.168 3.033 15.688 1.101 12 2.01zm8.332 10.966c-.774 1.704-.804 3.54-.085 5.267l-1.791.75c-.917-2.223-.805-4.805.395-6.86l1.481.843zM12 20v1.709c-3.15.84-6.195-.918-7.373-3.513-.774-1.704-.804-3.541-.085-5.267l-1.791-.75c-.917 2.223-.805 4.805.395 6.86C4.832 20.967 8.312 22.899 12 21.99zM3.668 9.034c.774-1.704.804-3.54.085-5.267l1.791-.75c.917 2.223.805 4.805-.395 6.86L3.668 9.034z"></path></svg>}
                  </div>
                  <div className="status-details">
                    <span className="status-title">Validation Agent:</span>
                    <span className="status-text">{getStatusText(workflowStatus.mapping)}</span>
                    <p className="status-description">Quality Assurance & Compliance Specialist</p>
                    {workflowStatus.mapping === 'in-progress' && estimatedTimeRemaining !== null && (
                      <p className="estimated-time">Estimated time remaining: {estimatedTimeRemaining} minutes</p>
                    )}
                    {workflowStatus.mapping === 'completed' && (
                      <p className="estimated-time">Estimated time remaining: Completed</p>
                    )}
                    {workflowStatus.mapping === 'pending' && (
                      <p className="estimated-time">Estimated time remaining: Not started</p>
                    )}
                    <div className="progress-bar-container">
                      <div className={`progress-bar ${workflowStatus.mapping === 'completed' ? 'full-width' : ''} ${workflowStatus.mapping === 'in-progress' ? 'in-progress-fill' : ''}`}></div>
                    </div>
                  </div>
                </div>

                <div className="status-item">
                  <div className={`status-icon ${getStatusColorClass(workflowStatus.flowBuilder)}`}>
                    {workflowStatus.flowBuilder === 'completed' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 15.586L6.707 12.293 5.293 13.707 10 18.414 19.707 8.707 18.293 7.293z"></path></svg>}
                    {workflowStatus.flowBuilder === 'in-progress' && <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2.291c3.15-.84 6.195.918 7.373 3.513.774 1.704.804 3.541.085 5.267l1.791.75c.917-2.223.805-4.805-.395-6.86C19.168 3.033 15.688 1.101 12 2.01zm8.332 10.966c-.774 1.704-.804 3.54-.085 5.267l-1.791.75c-.917-2.223-.805-4.805.395-6.86l1.481.843zM12 20v1.709c-3.15.84-6.195-.918-7.373-3.513-.774-1.704-.804-3.541-.085-5.267l-1.791-.75c-.917 2.223-.805 4.805.395 6.86C4.832 20.967 8.312 22.899 12 21.99zM3.668 9.034c.774-1.704.804-3.54.085-5.267l1.791-.75c.917 2.223.805 4.805-.395 6.86L3.668 9.034z"></path></svg>}
                  </div>
                  <div className="status-details">
                    <span className="status-title">Code Generation Agent:</span>
                    <span className="status-text">{getStatusText(workflowStatus.flowBuilder)}</span>
                    <p className="status-description">Final DDL & Documentation Generator</p>
                    <div className="progress-bar-container">
                      <div className={`progress-bar ${workflowStatus.flowBuilder === 'completed' ? 'full-width' : ''} ${workflowStatus.flowBuilder === 'in-progress' ? 'in-progress-fill' : ''}`}></div>
                    </div>
                  </div>
                  
			
                </div>

                {/* "Generate Complete README Documentation" button is removed as per request */}

                <div className="workflow-nav-buttons">
                  <button className="prev-btn" onClick={handlePrev}>Prev</button>
                  <button className="save-btn" onClick={handleNext} disabled={!allTasksCompleted}>Next</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    };

    export default WorkflowStatusPage;