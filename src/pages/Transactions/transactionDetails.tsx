import { GridRenderCellParams } from "@mui/x-data-grid";
import Badge from "../../components/badge";
import { Grid } from "@mui/material";
import Table from "../../components/table";
import TablePagination from "../../components/table/tablePagination";

const TransactionDetails = () => {
  const transactionArray = new Array(5)
    .fill(0)
    .map((_: any, index: number) => ({
      id: index,
      fullName: "TemiDayo",
      email: "tiamiyu@gmail.com",
      phoneNumber: "0811222221",
      revHead: "EKSA",
      amount: "NGN 20,000",
      status: "Successful",
      date: "20-10-2023",
    }));
  const transactionColumns = [
    { field: "fullName", headerName: "FULL NAME", width: 200 },
    { field: "email", headerName: "EMAIL", width: 200 },
    { field: "phoneNumber", headerName: "PHONE NUMBER", width: 200 },
    { field: "revHead", headerName: "REVENUE HEAD", width: 200 },

    { field: "amount", headerName: "AMOUNT", width: 200 },
    { field: "date", headerName: "DATE", width: 200 },
    {
      field: "status",
      headerName: "STATUS",
      width: 100,
      renderCell: (params: GridRenderCellParams<any>) => (
        <Badge text={params.value} type="success" />
      ),
    },
  ];

  return (
    <Grid container spacing={1}>
      <Grid item md={12}>
        <Table
          rows={transactionArray}
          columns={transactionColumns}
          title="Transaction Details"
          filter
          exportFlag
          tableTop
        />
        <TablePagination count={8} activeNumber={5} />
      </Grid>
    </Grid>
  );
};

export default TransactionDetails;
