import React, { useRef, useEffect, useState } from "react";
import { FaDownload, FaFilePdf } from "react-icons/fa";

interface FileViewerProps {
  pdfUrl: string;
}

const FileViewer: React.FC<FileViewerProps> = ({ pdfUrl }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    // Extract file name from URL
    const urlParts = pdfUrl.split("/");
    const extractedName = urlParts[urlParts.length - 1];
    setFileName(extractedName || "document");
  }, [pdfUrl]);

  const handleDownload = () => {
    if (isDownloading) return;

    setIsDownloading(true);

    try {
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const isPdf = pdfUrl.toLowerCase().endsWith(".pdf");
  const isExcel = pdfUrl.toLowerCase().match(/\.(xlsx|xls|csv)$/);

  return (
    <div style={{ padding: "20px" }}>
      {/* <h2>File Viewer</h2> */}

      {/* <div style={{ marginBottom: "20px" }}>
        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          style={{
            padding: "8px 16px",
            backgroundColor: isDownloading ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: isDownloading ? "not-allowed" : "pointer"
          }}
        >
          {isDownloading ? "Downloading..." : `Download ${fileName}`}
        </button>
      </div> */}
      <div
        className="fs-18 mb-3 rounded-circle shadow p-2 d-inline-flex align-items-center justify-content-center"
        style={{
          width: "50px",
          height: "50px",
          backgroundColor: "rgba(10, 141, 167, 0.1)",
        }}
        onClick={handleDownload}
      >
        <FaDownload
          size={20}
          onClick={
            () => {}
            // handleDowloadableReports(report?.file_link)
          }
          style={{ cursor: "pointer" }}
        />
      </div>

      {isPdf ? (
        <>
          {/* Hidden iframe for printing */}
          <iframe
            ref={iframeRef}
            src={pdfUrl}
            style={{ display: "none" }}
            title="PDF Print Frame"
          />

          {/* Visible iframe for viewing */}
          <iframe
            src={pdfUrl}
            style={{
              width: "100%",
              height: "500px",
              border: "1px solid #ccc",
            }}
            title="PDF Viewer"
          />
        </>
      ) : isExcel ? (
        <div
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            backgroundColor: "#f8f9fa",
            textAlign: "center",
          }}
        >
          <p>Excel file detected: {fileName}</p>
          <p>Click the download button above to save the file.</p>
        </div>
      ) : (
        <div
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            backgroundColor: "#f8f9fa",
            textAlign: "center",
          }}
        >
          <p>Unsupported file type: {fileName}</p>
        </div>
      )}
    </div>
  );
};

export default FileViewer;
