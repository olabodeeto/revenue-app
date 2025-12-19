import { GridRenderCellParams } from "@mui/x-data-grid";
import Badge from "../../components/badge";
import { Grid } from "@mui/material";
import Table from "../../components/table";
import TablePagination from "../../components/table/tablePagination";
import ContainerHead from "../../components/containerHead";
import CustomModal from "../../components/modal";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import useOTP from "../../hooks/otpHook";
import OtpModal from "../../components/otpModal";
import Button from "../../components/button";
import { useSelector } from "react-redux";
import { isPermitted } from "../../utils/permission";

const Invoices = () => {
  const [open, setOpen] = useState(false);
  const { otpFn, handleOtp, openOtpModal, setOpenOtpModal } = useOTP();

  const [filterString, setFilterString] = useState<string>("");

  const [startFormstate, setStartFormstate] = useState<any>({});
  const [formstate, setFormstate] = useState<any>({});
  const [invoiceArr, setInvoiceArr] = useState<any>(null);
  const [mdaArr, setMdaArr] = useState([]);
  const [revHeadArr, setRevHeadArr] = useState([]);
  const [metadata, setMetadata] = useState<any>({});
  const [activeIndex, setActiveIndex] = useState(1);
  const [errorstate, setErrorstate] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const user = useSelector((state: any) => state?.auth?.user);

  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);
  const handleSubmit = async (obj = {}) => {
    try {
      setLoading(true);
      let objFormstate = { ...obj };
      let resp = await api.post("/invoice", objFormstate);

      toast.success(resp?.message);
      await fetchInvoices();
      setFormstate({});
      setStartFormstate({});
      handleClose();
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };
  // const invoiceArr: any = [];
  // new Array(5)
  //   .fill(0)
  //   .map((_: any, index: number) => ({
  //     id: index,
  //     fullName: "TemiDayo",
  //     email: "tiamiyu@gmail.com",
  //     phoneNumber: "0811222221",
  //     revHead: "EKSA",
  //     amount: "NGN 20,000",
  //     status: "View Details",
  //     date: "20-10-2023",
  //   }));
  const invoiceColumns = [
    { field: "invoiceId", headerName: "INVOICE ID", width: 150 },
    { field: "amount", headerName: "AMOUNT (NGN)", width: 150, type: "number" },
    {
      field: "status",
      headerName: "STATUS",
      width: 100,
      renderCell: (params: GridRenderCellParams<any>) => (
        <Badge text={params.value} type={params.value} />
      ),
    },
    {
      field: "updatedAt",
      headerName: "DATE",
      type: "vdate",
      width: 250,
      renderCell: (params: GridRenderCellParams<any>) =>
        new Date(params.value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
        }),
    },

    { field: "mdaName", headerName: "MDA", width: 200, filter: "mda" },
    {
      field: "revHead",
      headerName: "Revenue Head",
      width: 200,
      filter: "revHead",
    },
  ];

  const createInv = () => {
    setFormstate({});
    setStartFormstate({});

    handleOpen();
  };

  const fetchInvoices = async () => {
    try {
      setFormstate({});

      if (!isPermitted(user, "ViewInvoices")) {
        setInvoiceArr([]);
        return;
      }
      let addString = filterString ? "&" + filterString : "";

      let resp = await api.get(`/invoice?page=${activeIndex}${addString}`);
      console.log(resp, "respINv");
      let invoiceArray: any = resp?.data;
      invoiceArray = invoiceArray instanceof Array ? invoiceArray : [];
      if (invoiceArray.length > 0) {
        invoiceArray = invoiceArray.map((inv: any) => {
          return {
            ...inv,
            revHead: inv?.revenueHead?.name,
            mdaName: inv?.revenueHead?.mda?.name,
            action: "",
          };
        });
      }
      setInvoiceArr(invoiceArray);
      setMetadata(resp.data);
    } catch (err) {}
  };

  const fetchMDAs = async () => {
    try {
      let resp = await api.get(`/mda`);

      let mdaArray: any = resp?.data?.data;
      mdaArray = mdaArray instanceof Array ? mdaArray : [];
      if (mdaArray.length > 0) {
        mdaArray = mdaArray.map(({ name, id }: any) => {
          return { label: name, value: id };
        });
      }
      setMdaArr(mdaArray);
    } catch (err) {}
  };

  const fetchRevHeads = async () => {
    try {
      if (!formstate.mda) return;
      let resp = await api.get(`/revenue-head/mda/${formstate.mda}`);

      let revHeadArray: any = resp?.data?.data;
      revHeadArray = revHeadArray instanceof Array ? revHeadArray : [];
      if (revHeadArray.length > 0) {
        revHeadArray = revHeadArray.map(({ name, id }: any) => {
          return { label: name, value: id };
        });
      }
      setRevHeadArr(revHeadArray);
    } catch (err) {}
  };

  console.log(mdaArr, "mda Array");

  useEffect(() => {
    fetchInvoices();
  }, [activeIndex, filterString]);

  useEffect(() => {
    fetchMDAs();
  }, []);

  useEffect(() => {
    fetchRevHeads();
  }, [formstate.mda]);

  return (
    <Grid container spacing={1}>
      <OtpModal
        open={openOtpModal}
        handleClose={() => setOpenOtpModal(false)}
        handleFn={otpFn}
      />
      <Grid item md={12}>
        {/* <ContainerHead title={`${invoiceArr?.length ?? 0} Invoices`} /> */}
        <Table
          showTitle
          rows={invoiceArr}
          columns={invoiceColumns}
          title={`${invoiceArr?.length ?? 0} Invoices`}
          filterFn={setFilterString}
          filter
          exportFlag={isPermitted(user, "DownloadInvoices")}
          exportStyle={{ backgroundColor: "#393645" }}
          tableTop
          endpoint="/invoice"
          rowClick={(params: any) => navigate(`/staff/invoices/${params.id}`)}
          otherButtons={
            isPermitted(user, "CreateInvoices") && (
              <Button
                style={{ width: "150px", height: "40px" }}
                onClick={() => handleOtp(createInv)}
                buttonText="Create Invoice"
                normal
              />
            )
          }
        />
        <TablePagination
          count={metadata?.totalPages}
          activeNumber={metadata?.currentPage}
          setActiveIndex={setActiveIndex}
        />
        <CustomModal
          open={open}
          startFormstate={startFormstate}
          formstate={formstate}
          setFormstate={setFormstate}
          errorstate={errorstate}
          setErrorstate={setErrorstate}
          handleClose={handleClose}
          handleSubmit={handleSubmit}
          triggerItems={["mda"]}
          title="Invoice"
          loading={loading}
          arrInput={[
            { title: "Name", name: "name" },
            { title: "Email", name: "email", type: "email" },
            {
              title: "Select MDA",
              name: "mda",
              type: "select",
              options: mdaArr,
            },
            {
              title: "Select Revenue Head",
              name: "revenueHeadId",
              type: "select",
              options: revHeadArr,
            },
            { title: "Amount", name: "amount", type: "number" },
          ]}
          flexDirection="row"
          flexWrap
          inputWidth="47.5%"
          inputBoxStyle={{ gap: "5%" }}
          inputBoxInputStyle={{ marginBottom: "30px" }}
        />
      </Grid>
    </Grid>
  );
};

export default Invoices;
