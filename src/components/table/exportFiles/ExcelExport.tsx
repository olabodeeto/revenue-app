import * as XLSX from "xlsx";

const ExcelDownloadButton = ({ data, filename }: any) => {
  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");

    // Create a blob object representing the data in Excel file format

    const file = XLSX.write(wb, { bookType: "xlsx", type: "file" });

    // Create a download link and trigger the download
    const link = document.createElement("a");
    // link.href = URL.createObjectURL(blob);
    link.href = file;
    link.download = filename || "data.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return <div onClick={downloadExcel}>Excel Sheet</div>;
};

export default ExcelDownloadButton;
