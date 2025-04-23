import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import PDFExportComponent from "./PdfViewer";
import { ModalProps } from 'react-bootstrap';

export default function ExportModal(props: ModalProps) {
  return (
    <Modal
    {...props}
    size="lg"
    aria-labelledby="contained-modal-title-vcenter"
    centered
  >
    <Modal.Header closeButton>
      <Modal.Title id="contained-modal-title-vcenter">
        Modal heading 
        
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>
    <PDFExportComponent pdfUrl={props.fileUrl} />
    </Modal.Body>
    <Modal.Footer>
      <Button onClick={props.onHide}>Close</Button>
    </Modal.Footer>
  </Modal>
);
  
}
