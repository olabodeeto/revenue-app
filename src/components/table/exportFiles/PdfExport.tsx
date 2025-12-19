import "jspdf-autotable";
// @ts-ignore
import jsPDF from "jspdf";

const PDFDownloadButton = ({ data, filename }: any) => {
  const downloadPDF = () => {
    // Create a new instance of jsPDF
    const pdf = new jsPDF();

    // Add a table to the PDF document
    // @ts-ignore
    pdf.autoTable({
      head: [Object.keys(data[0])],
      body: data.map((obj: any) => Object.values(obj)),
    });

    // Save the PDF with the specified filename
    pdf.save(filename || "data.pdf");
  };

  return <div onClick={downloadPDF}>PDF File</div>;
};

export default PDFDownloadButton;
