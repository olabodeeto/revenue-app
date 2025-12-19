import { Box, TextField } from "@mui/material";
import ContainerHead from "../../components/containerHead";
import MdaCard from "../../components/mdaCard";
import { MDALink } from "./styled";
import { useState, useEffect } from "react";
import Table from "../../components/table";
import TablePagination from "../../components/table/tablePagination";
import api from "../../utils/api";
import InputBox from "../../components/inputBox";
import { isEmptyObject, onChangeFn } from "../../utils/format";
import Button from "../../components/button";
import { toast } from "react-toastify";
import { GridRenderCellParams } from "@mui/x-data-grid";
import CustomModal from "../../components/modal";
import OtpModal from "../../components/otpModal";
import { useNavigate } from "react-router-dom";
import useOTP from "../../hooks/otpHook";

const MDA = () => {
  const [open, setOpen] = useState(false);
  const { otpFn, handleOtp, openOtpModal, setOpenOtpModal } = useOTP();

  const [mdaArr, setMdaArr] = useState<any>(null);
  const [filterString, setFilterString] = useState<string>("");
  const [formstate, setFormstate] = useState<any>({});
  const [startFormstate, setStartFormstate] = useState<any>({});
  const [metadata, setMetadata] = useState<any>({});
  const [errorstate, setErrorstate] = useState<any>({});
  const [activeIndex, setActiveIndex] = useState(1);
  const [loading, setLoading] = useState(false);
  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);
  const navigate = useNavigate();

  const MDAColumns = [
    {
      field: "name",
      headerName: "NAMES OF MDA",
      width: 200,
      renderCell: (params: GridRenderCellParams<any>) => (
        <MDALink
          onClick={() =>
            navigate(`/staff/mdas/revenue_head/${String(params.id)}`)
          }
        >
          {params.value}
        </MDALink>
      ),
    },
    {
      // field: "action",
      headerName: "",
      width: 50,
      renderCell: (params: GridRenderCellParams<any>) => (
        <MDALink
          onClick={() => handleOtp(() => fetchSingleMDA(String(params.id)))}
        >
          Edit
        </MDALink>
      ),
    },
    {
      field: "status",
      headerName: "",
      width: 60,
      renderCell: (params: GridRenderCellParams<any>) => (
        <MDALink
          onClick={() =>
            handleOtp(() =>
              handleUpdate(params.id, params.value === "inactive")
            )
          }
        >
          {params.value === "inactive" ? "Enable" : "Disable"}
        </MDALink>
      ),
    },
  ];

  const fetchMDAs = async () => {
    try {
      setFormstate({});
      let addString = filterString ? "&" + filterString : "";
      let resp = await api.get(`/mda?page=${activeIndex}${addString}`);
      console.log(resp, "resp");
      let mdaArray: any = resp?.data?.data;
      mdaArray = mdaArray instanceof Array ? mdaArray : [];
      if (mdaArray.length > 0) {
        mdaArray = mdaArray.map((mda: any) => {
          return { ...mda };
        });
      }
      setMdaArr(mdaArray);
      setMetadata(resp.data);
    } catch (err) {}
  };

  const fetchSingleMDA = async (id: string) => {
    try {
      let filteredMDA: any = mdaArr.find((mda: any) => mda.id === id);
      setStartFormstate({
        name: filteredMDA?.name,
        id: filteredMDA?.id,
        address: filteredMDA?.address,
        publicKey: filteredMDA?.publicKey,
      });
      handleOpen();
    } catch (err) {}
  };
  const createMDA = () => {
    setFormstate({});
    setStartFormstate({});
    handleOpen();
  };

  const handleUpdate = async (id: any, inactive: boolean) => {
    let obj = { id, status: inactive ? "active" : "inactive" };
    await handleSubmit(obj);
  };

  console.log(formstate, "Formstate");

  const handleSubmit = async (obj: any = {}) => {
    try {
      setLoading(true);
      let objFormstate = obj?.id
        ? obj
        : Object.keys(obj).length > 0
        ? obj
        : formstate?.id
        ? { ...formstate }
        : { ...formstate, id: undefined };
      let resp = objFormstate?.id
        ? await api.put(`/mda/${objFormstate?.id}`, objFormstate)
        : await api.post("/mda", objFormstate);
      console.log(resp, "resp");
      toast.success(resp?.message);
      await fetchMDAs();
      setFormstate({});
      setStartFormstate({});
      handleClose();
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMDAs();
  }, [activeIndex, filterString]);

  return (
    <>
      <OtpModal
        open={openOtpModal}
        handleClose={() => setOpenOtpModal(false)}
        handleFn={otpFn}
      />
      {/* <ContainerHead
        title={`${mdaArr?.length ?? 0} MDAs`}
        // btnTitle="Create MDA"
        // clickFn={() => handleOtp(createMDA)}
      /> */}
      <Box sx={{ width: "700px" }}>
        <Table
          rows={mdaArr}
          // @ts-ignore
          columns={MDAColumns}
          filterFn={setFilterString}
          tableTop
          filter
          endpoint={`/mda`}
          exportStyle={{ backgroundColor: "#393645" }}
          exportFlag
          title={`${mdaArr?.length ?? 0} MDAs`}
          otherButtons={
            <Button
              style={{ width: "150px", height: "40px" }}
              onClick={() => handleOtp(createMDA)}
              buttonText="Create MDA"
              normal
            />
          }
        />
        <TablePagination
          count={metadata?.totalPages}
          activeNumber={metadata?.currentPage}
          setActiveIndex={setActiveIndex}
        />
      </Box>
      <CustomModal
        open={open}
        startFormstate={startFormstate}
        setFormstate={setFormstate}
        errorstate={errorstate}
        setErrorstate={setErrorstate}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        loading={loading}
        title="MDA"
        arrInput={[
          { title: "Name of MDA", name: "name" },
          { title: "Address", name: "address" },

          { title: "API Public Key", name: "publicKey", required: false },
          {
            title: "API Secret Key",
            name: "secretKey",
            required: false,
          },
        ]}
        flexDirection="row"
        flexWrap
        inputWidth="47.5%"
        inputBoxStyle={{ gap: "5%" }}
        inputBoxInputStyle={{ marginBottom: "30px" }}
      />
    </>
  );
};
export default MDA;
