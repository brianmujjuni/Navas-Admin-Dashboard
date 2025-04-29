import React, { useRef } from "react";

interface PDFViewerProps {
  pdfUrl: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfUrl }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reports Viewer</h2>

      {/* Hidden iframe for printing */}
      <iframe
        ref={iframeRef}
        src={pdfUrl}
        style={{ display: "none" }}
        title="PDF Print Frame"
      />

      {/* Visible iframe for viewing (optional) */}
      <iframe
        src={pdfUrl}
        style={{
          width: "100%",
          height: "500px",
          border: "1px solid #ccc",
          marginBottom: "20px",
        }}
        title="PDF Viewer"
      />
    </div>
  );
};

export default PDFViewer;
