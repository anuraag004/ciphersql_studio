import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Editor } from '@monaco-editor/react';
import Toast from '../components/Toast';

const AssignmentAttempt = () => {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [code, setCode] = useState("-- Write your SQL query here\n");
    const [results, setResults] = useState(null);
    const [toast, setToast] = useState(null); // Toast state
    const [hint, setHint] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5001/api/assignments/${id}`)
            .then(res => {
                setAssignment(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                setToast({ message: "Failed to load assignment", type: "error" });
            });
    }, [id]);

    const [testStatus, setTestStatus] = useState('idle'); // 'idle', 'passed', 'failed'

    const validateResult = (userResults, expectedValue) => {
        if (!expectedValue || !Array.isArray(expectedValue)) return false;
        if (userResults.length !== expectedValue.length) return false;

        // Sort both arrays to ensure order doesn't affect comparison (optional, based on requirement)
        // For strict SQL challenges, order might matter. Assuming order matters for now as per "LeetCode" style.

        for (let i = 0; i < userResults.length; i++) {
            const userRow = userResults[i];
            const expectedRow = expectedValue[i];

            // Compare keys and values
            const userKeys = Object.keys(userRow);
            const expectedKeys = Object.keys(expectedRow);

            // Check if user has all expected columns (and maybe more, which is usually fine in SQL, but let's be strict for now)
            // Actually, usually we just check if the expected columns exist and match values.

            for (let key of expectedKeys) {
                // Loose equality to handle 1 vs '1' or 1000 vs 1000.00
                if (userRow[key] != expectedRow[key]) return false;
            }
        }
        return true;
    };

    const runQuery = async () => {
        setResults(null);
        setHint(null);
        setTestStatus('idle');
        try {
            const res = await axios.post('http://localhost:5001/api/queries/execute', { query: code });
            const userResults = res.data.results;
            setResults(userResults);

            if (assignment.expectedOutput && assignment.expectedOutput.value) {
                const passed = validateResult(userResults, assignment.expectedOutput.value);
                setTestStatus(passed ? 'passed' : 'failed');
                if (passed) {
                    setToast({ message: "Test Case Passed! 🎉", type: "success" });
                } else {
                    setToast({ message: "Test Case Failed", type: "error" });
                }
            } else {
                if (res.data.results.length === 0) {
                    setToast({ message: "Query executed successfully (No rows returned)", type: "success" });
                }
            }

        } catch (err) {
            const errorMsg = err.response?.data?.error || 'An error occurred';
            setToast({ message: errorMsg, type: "error" });
        }
    };

    const getHint = async () => {
        try {
            const res = await axios.post('http://localhost:5001/api/hints', {
                assignmentId: id,
                userQuery: code
            });
            setHint(res.data.hint);
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className='loader'>Loading...</div>;
    if (!assignment) return <div className='loader'>Assignment not found</div>;

    return (
        <div className='assignment-attempt-page'>
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
            <header className='header-actions'>
                <Link to="/" className='back-link'>&larr; Back to List</Link>
                <h2>{assignment.title}</h2>
            </header>

            <div className='content-area'>
                <div className='left-panel'>
                    <div className='problem-description'>
                        <span className={`badge ${assignment.description?.toLowerCase()}`}>{assignment.description}</span>
                        <h3>Problem Description</h3>
                        <p>{assignment.question}</p>
                    </div>
                    <div className='schema-viewer'>
                        <h4>Sample Data (Input)</h4>
                        {assignment.sampleTables && assignment.sampleTables.length > 0 ? (
                            assignment.sampleTables.map((table, idx) => (
                                <div key={idx} className="sample-table-container">
                                    <h5>Table: {table.tableName}</h5>
                                    <pre>{JSON.stringify(table.rows, null, 2)}</pre>
                                </div>
                            ))
                        ) : (
                            <p>No sample data available</p>
                        )}
                    </div>
                </div>

                <div className='right-panel'>
                    <div className='editor-container'>
                        <Editor
                            height="100%"
                            defaultLanguage="sql"
                            theme="vs-dark"
                            value={code}
                            onChange={(value) => setCode(value)}
                            options={{ minimap: { enabled: false }, fontSize: 14 }}
                        />
                    </div>
                    <div className='results-area'>
                        <div className='actions-bar'>
                            <button onClick={getHint} className="hint-btn">Get Hint</button>
                            <button onClick={runQuery}>Run Query</button>
                        </div>

                        {testStatus !== 'idle' && (
                            <div className={`test-status-banner ${testStatus}`}>
                                {testStatus === 'passed' ? '✅ Accepted' : '❌ Wrong Answer'}
                            </div>
                        )}

                        <div className='results-content'>
                            {hint && (
                                <div className="hint-box">
                                    <strong>💡 Hint:</strong> {hint}
                                    <button onClick={() => setHint(null)} className="close-hint">×</button>
                                </div>
                            )}
                            {/* Inline error removed, handled by Toast now */}
                            {results && (
                                results.length > 0 ? (
                                    <table className="results-table">
                                        <thead>
                                            <tr>
                                                {Object.keys(results[0]).map(key => <th key={key}>{key}</th>)}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {results.map((row, i) => (
                                                <tr key={i}>
                                                    {Object.values(row).map((val, j) => <td key={j}>{val}</td>)}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : <p>Query executed successfully. No rows returned.</p>
                            )}
                            {!results && !hint && <p>Results will appear here...</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignmentAttempt;
