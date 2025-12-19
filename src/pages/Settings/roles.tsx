import { GridRenderCellParams } from "@mui/x-data-grid";
import ContainerHead from "../../components/containerHead";
import Badge from "../../components/badge";
import Table from "../../components/table";
import { useNavigate } from "react-router-dom";
import { MDALink } from "../Mda/styled";
import Button from "../../components/button";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import { Box } from "@mui/material";
import { ActionBox, EditIconCust, UserIcon } from "./styled";

export default () => {
  const navigate = useNavigate();
  const [rolesArr, setRolesArr] = useState<any>(null);
  const [metadata, setMetadata] = useState<any>({});
  const [activeIndex, setActiveIndex] = useState(1);

  const userColumns = [
    {
      field: "roleName",
      headerName: "ROLE",
      width: 200,
      renderCell: (params: GridRenderCellParams<any>) => (
        <MDALink
          onClick={() => navigate(`/staff/settings/role-users/${params.id}`)}
        >
          {params.value}
        </MDALink>
      ),
    },
    { field: "staffs", headerName: "NUMBER OF USERS", width: 200 },
    {
      field: "action",
      headerName: "",
      width: 80,
      renderCell: (params: GridRenderCellParams<any>) => (
        <ActionBox>
          <MDALink
            onClick={() => navigate(`/staff/settings/role-create/${params.id}`)}
          >
            <EditIconCust />
          </MDALink>
          {"   "}
          <MDALink
            onClick={() => navigate(`/staff/settings/role-users/${params.id}`)}
          >
            <UserIcon />
          </MDALink>
        </ActionBox>
      ),
    },
  ];

  const fetchRoles = async () => {
    try {
      let resp = await api.get(`/role?page=${activeIndex}`);
      console.log(resp, "resp");
      let roleArray: any = resp?.data;
      roleArray = roleArray instanceof Array ? roleArray : [];
      if (roleArray.length > 0) {
        roleArray = roleArray.map((role: any) => {
          return { ...role, action: "" };
        });
      }
      setRolesArr(roleArray);
      setMetadata(resp.data);
    } catch (err) {}
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  return (
    <Box sx={{ width: "600px" }}>
      <Table
        rows={rolesArr}
        columns={userColumns}
        title={`${rolesArr?.length ?? 0} Role(s)`}
        showTitle
        // filter
        exportFlag
        exportStyle={{ backgroundColor: "#393645" }}
        tableTop
        endpoint="/role"
        otherButtons={
          <Button
            style={{ width: "150px", height: "40px" }}
            onClick={() => navigate("/staff/settings/role-create")}
            buttonText="Create Role"
            normal
          />
        }
      />
    </Box>
  );
};
