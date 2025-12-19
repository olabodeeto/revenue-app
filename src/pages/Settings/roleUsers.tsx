import Button from "../../components/button";
import { useNavigate, useParams } from "react-router-dom";
import { TableBox, TitleBox } from "./styled";
import RoleInput from "./roleInput";
import ContainerHead from "../../components/containerHead";
import Table from "../../components/table";
import { GridRenderCellParams } from "@mui/x-data-grid";
import Badge from "../../components/badge";
import CustomModal from "../../components/modal";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Dropdown from "../../components/dropdown";
import { Box, CircularProgress } from "@mui/material";
import EllipsisIcon from "../../assets/icons/ellipsis.svg";
import BackArrow from "../../assets/icons/backArrow.svg";

export default () => {
  const { id: paramId } = useParams();
  const [open, setOpen] = useState(false);
  const user = useSelector((state: any) => state?.auth?.user);
  const navigate = useNavigate();

  const [startFormstate, setStartFormstate] = useState<any>({});
  const [formstate, setFormstate] = useState<any>({});
  const [topFormstate, setTopFormstate] = useState<any>({});

  const [mdaOpt, setMdaOpt] = useState<any>([]);
  const [staffRec, setStaffRec] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [pgloading, setPgLoading] = useState(false);
  const [errorstate, setErrorstate] = useState<any>({});
  const [modalContent, setModalContent] = useState<number | undefined>();
  const [rolesArr, setRolesArr] = useState<any>([]);

  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);
  const handleOpenUser = (item: any = {}) => {
    handleOpen();
    setModalContent(undefined);
    if (item.staffMdas instanceof Array) {
      item.mdas = item.staffMdas.map((staff: any) => ({
        value: staff.id,
        label: staff?.mda?.name,
      }));
    }
    setStartFormstate(item);
    setFormstate(item);
  };
  const changeRole = (item: any) => {
    console.log(item, "Item");
    setStartFormstate(item);
    handleOpen();
    setModalContent(1);
  };

  const changeStatus = async (item: any) => {
    item.status = item.status === "active" ? "inactive" : "active";
    await handleSubmit(item, 2);
  };

  let menuArr = (item: any) => [
    { label: "Change Role", fn: () => changeRole(item) },
    {
      label: item?.status === "inactive" ? "Activate" : "Deactivate ",
      fn: () => changeStatus(item),
    },
    { label: "Edit", fn: () => handleOpenUser(item) },
  ];
  const userColumns = [
    { field: "names", headerName: "NAME", width: 200 },
    { field: "email", headerName: "EMAIL", width: 300 },
    { field: "phone", headerName: "PHONE NUMBER", width: 200 },
    {
      field: "staffMdas",
      headerName: "MDA",
      width: 200,
      renderCell: (params: GridRenderCellParams<any>) => {
        console.log(params);
        // @ts-ignore
        if (!params?.row?.staffMdas instanceof Array) return null;
        return params.row.staffMdas
          .map((mdaRec: any) => mdaRec?.mda?.name)
          .join(",");
      },
    },
    {
      field: "action",
      headerName: "",
      width: 200,
      renderCell: (params: GridRenderCellParams<any>) => (
        <Dropdown
          title={<img src={EllipsisIcon} />}
          menuArr={menuArr(params?.row)}
          id={params.id}
        />
      ),
    },

    // { field: "createdAt", headerName: "", width: 200 },
  ];

  const handleSubmit = async (
    obj: any = {},
    operationId: number | undefined = undefined
  ) => {
    try {
      setLoading(true);
      let mdas: any, resp: any, objFormstate: any;
      operationId = operationId ?? modalContent;
      switch (operationId) {
        case 1:
          objFormstate = {
            // ...obj,
            names: obj?.names,
            email: obj?.email,
            phone: obj?.phone,
            staffId: obj?.id,
            id: obj?.id,
            roleId: obj?.roleId,
          };
          resp = await api.post("/update-user", objFormstate);
          break;
        case 2:
          objFormstate = {
            // ...obj,
            names: obj?.names,
            email: obj?.email,
            phone: obj?.phone,
            staffId: obj?.id,
            id: obj?.id,
            status: obj?.status,
          };
          resp = await api.post("/update-user", objFormstate);
          break;
        default:
          // console.log(obj, "OOBj");
          mdas =
            obj?.mdas instanceof Array
              ? obj.mdas.map((el: any) => el.value)
              : [];
          objFormstate = {
            names: obj?.names,
            email: obj?.email,
            phone: obj?.phone,
            roleId: paramId,
            businessId: user?.businessId,
            mdas,
          };
          if (obj.id) {
            objFormstate.staffId = obj.id;
            objFormstate.id = obj.id;

            resp = await api.post("/update-user", objFormstate);
          } else resp = await api.post("/staff/add-account", objFormstate);
      }

      console.log(resp, "resp");
      toast.success(resp?.message);
      setFormstate({ ...formstate, names: "", phone: "", email: "", mdas: "" });
      setStartFormstate({});

      handleClose();
      await fetchRolesById(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  const fetchRolesById = async (refresh = true) => {
    try {
      // alert("Test");
      setPgLoading(refresh);
      let resp = await api.get(`/role/get-details/${paramId}`);
      console.log(resp, "resp");

      let perculiarRole = resp?.data instanceof Object ? resp?.data : {};
      let obj: any = {
        roleName: perculiarRole?.roleName,
        description: perculiarRole?.description,
      };

      if (perculiarRole?.permissions) {
        let permArr = perculiarRole.permissions;
        let permObj: any = {};
        for (let perm of permArr) {
          permObj[perm] = true;
        }
        obj = {
          ...obj,
          ...permObj,
        };
      }
      if (perculiarRole?.staffs instanceof Array) {
        setStaffRec(perculiarRole.staffs);
      }

      console.log(obj, "Formstate");
      setTopFormstate(obj);
      setFormstate(obj);
      await fetchMDAs();
      await fetchRoles();
    } catch (err) {
      console.log(err);
    } finally {
      setPgLoading(false);
    }
  };

  const fetchMDAs = async () => {
    try {
      let resp = await api.get(`/mda`);
      console.log(resp, "resp");
      let mdaArray: any = resp?.data?.data;
      mdaArray = mdaArray instanceof Array ? mdaArray : [];
      if (mdaArray.length > 0) {
        mdaArray = mdaArray.map((mda: any) => {
          return { value: mda.id, label: mda.name };
        });
        setMdaOpt(mdaArray);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchRoles = async () => {
    try {
      let resp = await api.get(`/role`);
      console.log(resp, "resp");
      let roleArray: any = resp?.data;
      roleArray = roleArray instanceof Array ? roleArray : [];
      if (roleArray.length > 0) {
        roleArray = roleArray.map((role: any) => {
          return { value: role.id, label: role.roleName };
        });
      }
      setRolesArr(roleArray);
    } catch (err) {}
  };

  const showTitle = () => {
    switch (modalContent) {
      case 1:
        return `Change Role -- ${startFormstate.names}`;
      default:
        return "User";
    }
  };
  const showInput = () => {
    switch (modalContent) {
      case 1:
        return [
          {
            title: "Assign Role",
            name: "roleId",
            type: "select",
            options: rolesArr,
          },
        ];
      default:
        return [
          { title: "Name", name: "names" },
          { title: "Email", name: "email" },
          { title: "Phone Number", name: "phone" },
          {
            title: "Assign MDA/Agency",
            name: "mdas",
            type: "rselect",
            options: mdaOpt,
            selectAll: true,
          },
        ];
    }
  };

  useEffect(() => {
    if (paramId) fetchRolesById();
  }, []);

  console.log("Checking...");
  // return null;
  return pgloading ? (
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
    <>
      <img
        src={BackArrow}
        onClick={() => navigate("/staff/settings/2")}
        style={{ cursor: "pointer" }}
      />
      <RoleInput disabled fstate={topFormstate} />
      <TableBox>
        <Table
          rows={staffRec}
          columns={userColumns}
          title={`${staffRec.length} Users`}
          showTitle
          exportFlag
          tableTop
          endpoint={`/role/get-details/${paramId}`}
          exportStyle={{ backgroundColor: "#393645" }}
          otherButtons={
            <Button
              style={{ width: "100px", height: "40px" }}
              onClick={handleOpenUser}
              buttonText="Add User"
              normal
            />
          }
        />
      </TableBox>

      <CustomModal
        open={open}
        formstate={formstate}
        startFormstate={startFormstate}
        setFormstate={setFormstate}
        errorstate={errorstate}
        setErrorstate={setErrorstate}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        loading={loading}
        title={showTitle()}
        fullTitle={showTitle() !== "User"}
        arrInput={showInput()}
        // flexDirection="row"
        // flexWrap
        // inputWidth="47.5%"
        inputBoxStyle={{ gap: "20px", padding: "30px", width: "400px" }}
        // inputBoxInputStyle={{ marginBottom: "30px" }}
      />
    </>
  );
};
