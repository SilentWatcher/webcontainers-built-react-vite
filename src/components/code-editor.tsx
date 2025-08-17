import { Editor } from '@monaco-editor/react';
import React from 'react';
import { VITE_REACT_TEMPLATE } from '../templates/react-vite';
import { getLanguageFromFileName } from '../utils/get-language-from-file-name';
import type { WebContainer } from '@webcontainer/api';

export default function CodeEditor({
  webContainer,
}: {
  webContainer: WebContainer | null;
}) {
  const [activeFile, setActiveFile] = React.useState(
    () => VITE_REACT_TEMPLATE.entry,
  );
   const language = getLanguageFromFileName(activeFile);
 
  const currentFile = VITE_REACT_TEMPLATE.files[activeFile];


   const handleCodeChange = async (content: string) => {
    if (!webContainer) return;
 
    await webContainer.fs.writeFile(activeFile, content);
  };
 
  return (
    <div className="h-full">
      <ul className="flex">
        {VITE_REACT_TEMPLATE.visibleFiles.map((file) => (
          <li key={file}>
            <button
              className={`bg-gray-800 px-2 py-1 text-white hover:bg-gray-700 ${activeFile === file ? 'bg-gray-950 hover:bg-gray-900' : ''}`}
              onClick={() => setActiveFile(file)}
            >
              {file}
            </button>
          </li>
        ))}
      </ul>
      <Editor
        theme="vs-dark"
        onChange={(value) => handleCodeChange(value || '')}
        path={activeFile}
        // defaultValue={currentFile.contents}
               defaultValue={currentFile.file.contents as string} // Ideally, worry about the encoding in production, for our example, this is fine. 
        defaultLanguage={language}
      />
    </div>
  );
}