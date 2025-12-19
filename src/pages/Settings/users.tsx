import { GridRenderCellParams } from "@mui/x-data-grid";
import ContainerHead from "../../components/containerHead";
import Badge from "../../components/badge";
import Table from "../../components/table";
import { useNavigate } from "react-router-dom";

export default () => {
  const navigate = useNavigate();
  const userColumns = [
    { field: "transRef", headerName: "USER", width: 200 },
    { field: "revenueHead", headerName: "EMAIL", width: 300 },
    { field: "amount", headerName: "PHONE NUMBER", width: 200 },
    { field: "createdAt", headerName: "ROLE", width: 200 },
    { field: "createdAt", headerName: "DATE", width: 200 },
    {
      field: "status",
      headerName: "STATUS",
      width: 100,
      renderCell: (params: GridRenderCellParams<any>) => (
        <Badge text={params.value} type={params.value} />
      ),
    },
    { field: "createdAt", headerName: "", width: 200 },
  ];
  return (
    <>
      <ContainerHead
        title={`${0} User`}
        btnTitle="Create User"
        clickFn={() => navigate("/staff/settings/user-create")}
      />
      <Table
        rows={[]}
        columns={userColumns}
        title={`${2} Users`}
        showTitle={false}
        filter
        exportFlag
        tableTop
      />
    </>
  );
};
