import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import TableTop from "./tableTop";
import { CircularProgress } from "@mui/material";

// const columns: GridColDef[] = [
//   { field: "id", headerName: "ID", width: 90 },
//   {
//     field: "firstName",
//     headerName: "First name",
//     width: 150,
//     editable: true,
//   },
//   {
//     field: "lastName",
//     headerName: "Last name",
//     width: 150,
//     editable: true,
//   },

// ];

// const rows = [
//   { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
//   { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },

// ];

interface TabProperties {
  tabStyle?: any;
  rows: any;
  columns: GridColDef[];
  title?: string;
  filter?: boolean;
  exportFlag?: boolean;
  tableTop?: boolean;
  showTitle?: boolean;
  otherButtons?: any;
  exportStyle?: any;
  rowClick?: Function;
  filterFn?: Function;
  endpoint?: string;
}

export default function Table({
  tabStyle = {},
  rows,
  columns,
  title,
  filter,
  filterFn,
  exportFlag,
  tableTop,
  showTitle = true,
  otherButtons = null,
  exportStyle = {},
  rowClick,
  endpoint,
}: TabProperties) {
  let columnsRef: GridColDef[] = columns.map((column: GridColDef) => {
    let obj: any = { ...column };
    // obj.width = `${100 / columns.length}%`;
    obj.width = obj.width ?? 170;

    return obj;
  });
  columnsRef.unshift({ field: "sn", headerName: "SN" });
  let sn = 0;
  const tabRows = rows
    ? rows.map((row: any) => {
        let obj = { ...row };
        obj.sn = ++sn;
        if (row.amount) {
          let num = Number(row.amount);
          num = isNaN(num) ? 0 : num;
          obj.amount = num.toFixed(2);
        }
        return obj;
      })
    : null;

  const handleRowClick = (params: any) => rowClick && rowClick(params);
  console.log("Rowsss", rows);
  return !rows ? (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CircularProgress sx={{ color: "#760000" }} />
    </Box>
  ) : (
    <Box sx={{ width: "100%", ...tabStyle }}>
      {tableTop && (
        <TableTop
          title={title}
          filter={filter}
          exportFlag={exportFlag}
          filterFn={filterFn}
          // rows={rows}
          endpoint={endpoint}
          columns={columns}
          showTitle={showTitle}
          otherButtons={otherButtons}
          exportStyle={exportStyle}
        />
      )}
      {rows.length <= 0 ? (
        <Box
          sx={{
            width: "100%",
            border: "1px solid #ccc",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px 0",
          }}
        >
          No record found
        </Box>
      ) : (
        <DataGrid
          rows={tabRows}
          columns={columnsRef}
          // initialState={{
          //   pagination: {
          //     paginationModel: {
          //       pageSize: 5,
          //     },
          //   },
          // }}
          sx={{
            "& .MuiDataGrid-cell": {
              cursor: "pointer",
              "&:hover": {
                border: "none",
              },
              "&:focus": {
                border: "none",
                outline: "none !important",
              },
            },
            "& .MuiDataGrid-columnHeaders": {
              background: "#F8FAFC",
              boxShadow: "0px -1px 0px 0px #CBD5E1 inset",
              color: "#292929",
              fontFamily: "Poppins",
              fontSize: "12px",
              fontStyle: "normal",
              fontWeight: 600,
              lineHeight: "18px" /* 150% */,
              letterSpacing: "0.96px",
              textTransform: "uppercase",
              textAlign: "center",
            },
            "& .MuiDataGrid-footerContainer": {
              display: "none",
            },
          }}
          pageSizeOptions={[]}
          onRowClick={handleRowClick}
          // checkboxSelection
          // disableRowSelectionOnClick
        />
      )}
    </Box>
  );
}
