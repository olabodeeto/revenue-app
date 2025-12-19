import { Box, TextField } from "@mui/material";
import ContainerHead from "../../../components/containerHead";
import { MDALink } from "../styled";
import { useState, useEffect } from "react";
import Table from "../../../components/table";
import TablePagination from "../../../components/table/tablePagination";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import { GridRenderCellParams } from "@mui/x-data-grid";
import CustomModal from "../../../components/modal";
import { useParams } from "react-router-dom";
import OtpModal from "../../../components/otpModal";
import useOTP from "../../../hooks/otpHook";
import Button from "../../../components/button";

const RevenueHead = () => {
  const { otpFn, handleOtp, openOtpModal, setOpenOtpModal } = useOTP();

  const [open, setOpen] = useState(false);
  const { id: mdaId } = useParams();
  const [revHeadArr, setRevHeadArr] = useState<any>(null);
  const [formstate, setFormstate] = useState<any>({});
  const [startFormstate, setStartFormstate] = useState<any>({});
  const [metadata, setMetadata] = useState<any>({});
  const [errorstate, setErrorstate] = useState<any>({});
  const [activeIndex, setActiveIndex] = useState(1);
  const [filterString, setFilterString] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);

  const RHColumns = [
    { field: "name", headerName: "Revenue Head", width: 200 },
    {
      field: "amount",
      type: "number",
      headerName: "Amount Payable",
      width: 200,
    },
    {
      field: "amountEditable",

      headerName: "Editable",
      width: 200,
    },
    {
      field: "action",
      headerName: "",
      width: 200,
      renderCell: (params: GridRenderCellParams<any>) => (
        <MDALink
          onClick={() => handleOtp(() => fetchSingleRHead(String(params.id)))}
        >
          {" "}
          Edit
        </MDALink>
      ),
    },
  ];

  const fetchRHs = async () => {
    try {
      setFormstate({});
      let addString = filterString ? "&" + filterString : "";

      let resp = await api.get(
        `/revenue-head/mda/${mdaId}?page=${activeIndex}${addString}`
      );
      console.log(resp, "resp");
      let revHeadArray: any = resp?.data?.data;
      revHeadArray = revHeadArray instanceof Array ? revHeadArray : [];
      if (revHeadArray.length > 0) {
        revHeadArray = revHeadArray.map((rHead: any) => {
          return {
            ...rHead,
            amountEditable: rHead?.amountEditable ? "YES" : "NO",
            action: "",
          };
        });
      }
      setRevHeadArr(revHeadArray);

      setMetadata(resp.data);
    } catch (err) {}
  };

  const fetchSingleRHead = async (id: string) => {
    try {
      let filteredRhead: any = revHeadArr.find((rHead: any) => rHead.id === id);
      setStartFormstate({
        name: filteredRhead?.name,
        id: filteredRhead?.id,
        amount: filteredRhead?.amount,
        amountEditable: filteredRhead?.amountEditable,
      });
      handleOpen();
    } catch (err) {}
  };
  const createFn = () => {
    setFormstate({});
    setStartFormstate({});

    handleOpen();
  };

  const handleSubmit = async (obj: any = {}) => {
    try {
      setLoading(true);
      let objFormstate = { ...obj, id: undefined, mdaId };
      let resp = obj?.id
        ? await api.put(`/revenue-head/${obj?.id}`, objFormstate)
        : await api.post("/revenue-head", objFormstate);
      console.log(resp, "resp");
      toast.success(resp?.message);
      await fetchRHs();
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
    fetchRHs();
  }, [activeIndex, filterString]);

  return (
    <>
      <OtpModal
        open={openOtpModal}
        handleClose={() => setOpenOtpModal(false)}
        handleFn={otpFn}
      />
      <ContainerHead
        // re-work on this...
        title={metadata?.mda?.name ?? metadata?.name ?? ""}
        // btnTitle="Create Revenue Head"
        // clickFn={() => handleOtp(createFn)}
      />
      <Box sx={{ width: "800px" }}>
        <Table
          rows={revHeadArr}
          // @ts-ignore
          columns={RHColumns}
          filterFn={setFilterString}
          tableTop
          filter
          endpoint={`/revenue-head/mda/${mdaId}`}
          exportFlag
          exportStyle={{ backgroundColor: "#393645" }}
          otherButtons={
            <Button
              style={{ width: "200px", height: "40px" }}
              onClick={() => handleOtp(createFn)}
              buttonText="Create Revenue Head"
              normal
            />
          }
          title={`${metadata?.count ?? 0} Revenue Head`}
        />
        <TablePagination
          count={metadata?.totalPages}
          activeNumber={metadata?.currentPage}
          setActiveIndex={setActiveIndex}
        />
      </Box>
      <CustomModal
        open={open}
        formstate={formstate}
        startFormstate={startFormstate}
        setFormstate={setFormstate}
        errorstate={errorstate}
        setErrorstate={setErrorstate}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        title="Revenue Head"
        loading={loading}
        arrInput={[
          { title: "Name", name: "name" },
          { title: "Amount", name: "amount", type: "number" },
          {
            title: "Do you want the amount fixed?",
            name: "amountEditable",
            type: "switch",
            required: false,
          },
        ]}
      />
    </>
  );
};
export default RevenueHead;
