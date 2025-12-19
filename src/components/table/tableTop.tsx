import {
  ButtonBox,
  ColoredButton,
  ColoredText,
  PlainButton,
  PlainText,
  TContainer,
  TitleBox,
  ExportBoxUl,
  ExportBoxLi,
} from "./styled";
import FilterIcon from "../../assets/icons/filter.svg";
import ExportIcon from "../../assets/icons/export.svg";
import PdfIcon from "../../assets/icons/pdf.png";
import ExcelIcon from "../../assets/icons/excel.png";
import { useEffect, useState } from "react";
import ExcelExport from "./exportFiles/ExcelExport";
import PdfExport from "./exportFiles/PdfExport";
import FilterBox from "./filterBox";
import api from "../../utils/api";

interface Props {
  title?: string;
  filter?: boolean;
  exportFlag?: boolean;
  columns: any[];
  // rows: any[];
  endpoint?: string;
  showTitle: boolean;
  filterFn?: Function;
  otherButtons: any;
  exportStyle: any;
}

export default ({
  title,
  filter,
  exportFlag,
  exportStyle = {},
  // rows = [],
  columns = [],
  showTitle,
  filterFn,
  otherButtons,
  endpoint,
}: Props) => {
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [formstate, setFormstate] = useState({} as any);

  console.log(formstate, "Formstate");
  const [data, setData] = useState<any>([]);

  const handleOpenExportBox = () => {
    setIsExportOpen((prev) => !prev);
    setIsFilterOpen(false);
  };

  const handleReset = () => {
    setFormstate({});
    filterFn && filterFn("");
  };
  const handleFilter = () => {
    // filterFn && filterFn(formstate);
    fectchData(formstate);
  };

  const handleOpenFilterBox = () => {
    setIsFilterOpen((prev) => !prev);
    setIsExportOpen(false);
  };

  const fectchData = async (objFilter: any = {}) => {
    //fetch from db
    if (!endpoint) return;
    let arrFilter = [];
    let url = "";
    for (let el in objFilter) {
      if (objFilter[el]) {
        let keyStr = "";
        switch (el) {
          case "revHead":
            keyStr = "revenueHead";
            break;
          default:
            keyStr = el;
        }
        arrFilter.push(`${keyStr}=${encodeURIComponent(objFilter[el])}`);
      }
    }
    if (arrFilter.length > 0) {
      url = "?" + arrFilter.join("&");
      filterFn && filterFn(arrFilter.join("&"));
    }
    let endpointUrl = `${endpoint}${url}`;
    let resp = await api.get(endpointUrl);
    console.log(resp, "resp");
    let rows: any = resp?.data;
    if (
      endpoint == "/payments" ||
      endpoint == "/mda" ||
      endpoint.includes("/revenue-head/mda")
    )
      rows = rows?.data;
    if (endpoint.includes("/role/get-details")) rows = resp?.data?.staffs;

    let arr: any = [];

    if (rows.length > 0) {
      for (let rowEl of rows) {
        let obj: any = {};
        columns.map((column) => {
          switch (column.field) {
            case "updatedAt":
            case "createdAt":
              obj[column.headerName] = new Date(
                rowEl[column.field]
              ).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "numeric",
              });
              break;
            case "mdaName":
              obj[column.headerName] = rowEl[column.field]
                ? rowEl[column.field]
                : endpoint === "/invoice"
                ? rowEl?.revenueHead?.mda?.name
                : rowEl?.mda?.name;
              break;
            case "revHead":
            case "revenueHead":
              obj[column.headerName] =
                typeof rowEl[column.field] === "string"
                  ? rowEl[column.field]
                  : rowEl?.revenueHead?.name;
              break;
            default:
              obj[column.headerName] = rowEl[column.field];
          }
          ///some special properties///
        });
        arr.push(obj);
      }
    } else {
      let obj: any = {};
      columns.map((column) => {
        obj[column.headerName] = "";
      });
      arr.push(obj);
    }

    setData(arr);
  };
  useEffect(() => {
    fectchData();
  }, [columns]);

  return (
    <>
      <TContainer>
        <TitleBox>{showTitle ? title ?? "" : ""}</TitleBox>
        <ButtonBox>
          {filter && (
            <PlainButton onClick={handleOpenFilterBox}>
              <img src={FilterIcon} alt="" />
              <PlainText>Filter</PlainText>
            </PlainButton>
          )}
          <div style={{ position: "relative" }}>
            {exportFlag && (
              <ColoredButton onClick={handleOpenExportBox} style={exportStyle}>
                <img src={ExportIcon} alt="" />
                <ColoredText>Export</ColoredText>
              </ColoredButton>
            )}
            <ExportBoxUl exportActive={isExportOpen}>
              <ExportBoxLi>
                <img src={ExcelIcon} />
                <ExcelExport data={data} filename={`${title ?? "data"}.xlsx`} />
              </ExportBoxLi>
              <ExportBoxLi>
                <img src={PdfIcon} alt="" />
                <PdfExport data={data} filename={`${title ?? "data"}.pdf`} />
              </ExportBoxLi>
            </ExportBoxUl>
          </div>
          {otherButtons}
        </ButtonBox>
      </TContainer>
      <FilterBox
        isFilterOpen={isFilterOpen}
        setIsFilterOpen={setIsFilterOpen}
        handleReset={handleReset}
        handleFilter={handleFilter}
        columns={columns}
        formstate={formstate}
        setFormstate={setFormstate}
      />
    </>
  );
};
