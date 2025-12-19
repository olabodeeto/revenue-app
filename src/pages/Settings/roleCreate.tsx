import Button from "../../components/button";
import { useNavigate, useParams } from "react-router-dom";
import { TitleBox } from "./styled";
import RoleInput from "./roleInput";
import { useEffect, useState } from "react";
import { isEmptyObject } from "../../utils/format";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { Box, CircularProgress } from "@mui/material";
import BackArrow from "../../assets/icons/backArrow.svg";

export default () => {
  const { id: paramId } = useParams();
  const [formstate, setFormstate] = useState({} as any);
  const [pgloading, setPgLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const arrangePermissionObjects = () => {
    let obj: any = {};
    obj.roleName = formstate?.roleName;
    obj.description = formstate?.description;
    let permissions = [];
    for (let elm in formstate) {
      if (!["roleName", "description"].includes(elm) && formstate[elm]) {
        permissions.push(elm);
      }
    }
    obj.permissions = permissions;
    return obj;
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      let objFormstate = arrangePermissionObjects();
      let resp = paramId
        ? await api.post(`/role/update/${paramId}`, objFormstate)
        : await api.post("/role/create", objFormstate);

      toast.success(resp?.message);
      navigate("/staff/settings/2");
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  const fetchRolesById = async () => {
    try {
      setPgLoading(true);
      let resp = await api.get(`/role/get-details/${paramId}`);
      console.log(resp, "resp");

      let perculiarRole = resp?.data instanceof Object ? resp?.data : {};
      let obj: any = {};

      if (perculiarRole?.permissions) {
        let permArr = perculiarRole.permissions;
        let permObj: any = {};
        for (let perm of permArr) {
          permObj[perm] = true;
        }
        obj = {
          ...obj,
          ...permObj,
          roleName: perculiarRole?.roleName,
          description: perculiarRole?.description,
        };
      }

      console.log(obj, "Formstate");
      setFormstate(obj);
    } catch (err) {
      console.log(err);
    } finally {
      setPgLoading(false);
    }
  };

  useEffect(() => {
    if (paramId) fetchRolesById();
  }, []);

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

      <TitleBox>{paramId ? "Edit" : "Create"} role</TitleBox>
      <RoleInput fstate={formstate} setFstate={setFormstate} />
      <Button
        style={{ width: "200px", height: "40px", marginTop: "30px" }}
        onClick={handleSubmit}
        buttonText={`${paramId ? "Update" : "Create"}`}
        loading={loading}
        normal
        disabled={isEmptyObject(formstate, ["roleName"])}
      />
    </>
  );
};
