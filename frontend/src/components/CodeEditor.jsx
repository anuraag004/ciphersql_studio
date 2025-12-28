import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ code, onChange }) => {
  const handleEditorChange = (value, event) => {
    onChange(value);
  };

  return (
    <div className='editor-container'>
      <Editor
        height='60vh'
        defaultLanguage='sql'
        defaultValue='-- Write your SQL query here'
        value={code}
        onChange={handleEditorChange}
        theme='vs-dark'
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
};
export default CodeEditor;