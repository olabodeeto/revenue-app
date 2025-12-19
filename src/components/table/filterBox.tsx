import {
  CloseImg,
  ColoredButton,
  ColoredText,
  FilterBoxInput,
  FilterBoxInputAndLabel,
  FilterBoxInputContainer,
  FilterContainer,
  FlexBox,
  PlainButton,
  PlainText,
  ResetButtonContainer,
} from "./styled";
import CloseIcon from "../../assets/icons/close.svg";
import { useEffect, useState } from "react";
import { onChangeFn } from "../../utils/format";
import InputBox from "../inputBox";
import api from "../../utils/api";

export default ({
  isFilterOpen,
  setIsFilterOpen,
  handleReset,
  handleFilter,
  columns,
  formstate,
  setFormstate,
}: any) => {
  const [dbItems, setDbItems] = useState<any>({});

  const fetchMDAs = async () => {
    try {
      setFormstate({});
      let resp = await api.get(`/mda`);
      let mdaArray: any = resp?.data?.data;
      mdaArray = mdaArray instanceof Array ? mdaArray : [];
      if (mdaArray.length > 0) {
        mdaArray = mdaArray.map((mdItem: any) => {
          return { label: mdItem?.name, value: mdItem?.id };
        });
      }
      setDbItems({ ...dbItems, mda: mdaArray });
    } catch (err) {}
  };

  const fetchRHs = async (mdaId: string) => {
    try {
      let resp = await api.get(`/revenue-head/mda/${mdaId}`);

      let revHeadArray: any = resp?.data?.data;
      revHeadArray = revHeadArray instanceof Array ? revHeadArray : [];
      if (revHeadArray.length > 0) {
        revHeadArray = revHeadArray.map((revItem: any) => {
          return { label: revItem?.name, value: revItem?.id };
        });
      }
      setDbItems({ ...dbItems, revHead: revHeadArray });
    } catch (err) {}
  };

  useEffect(() => {
    if (columns.find((el: any) => el.filter === "mda")) fetchMDAs();
  }, []);

  useEffect(() => {
    if (columns.find((el: any) => el.filter === "revHead"))
      fetchRHs(formstate.mdaName);
  }, [formstate.mdaName]);

  const displayFields = () => {
    return columns.map((column: any, index: number) => {
      if (!column.headerName || column.filter === false) return null;
      if (column.filter === "mda" || column.filter === "revHead") {
        return (
          <FilterBoxInputAndLabel key={`${index}CC${column.field}`}>
            {column.headerName}

            <InputBox
              type="select"
              value={formstate[column.field] ?? ""}
              onChange={(e: any) =>
                onChangeFn(
                  e,
                  column.field,
                  formstate,
                  setFormstate,
                  column.type
                )
              }
              style={{ height: 38 }}
              options={column.filter ? dbItems[String(column?.filter)] : []}
            />
          </FilterBoxInputAndLabel>
        );
      }
      return (
        <FilterBoxInputAndLabel key={`${index}CC${column.field}`}>
          {column.headerName}
          {column.type === "vdate" ? (
            <>
              <FilterBoxInput
                // value={formstate[`start${column.field}`] ?? ""}
                value={formstate[`startdate`] ?? ""}
                onChange={(e) =>
                  onChangeFn(
                    e,
                    `startdate`,
                    formstate,
                    setFormstate,
                    column.type
                  )
                }
                type="date"
              />
              TO
              <FilterBoxInput
                // value={formstate[`end${column.field}`] ?? ""}
                value={formstate[`enddate`] ?? ""}
                onChange={(e) =>
                  onChangeFn(e, `enddate`, formstate, setFormstate, column.type)
                }
                type="date"
              />
            </>
          ) : (
            <FilterBoxInput
              value={formstate[column.field] ?? ""}
              onChange={(e) =>
                onChangeFn(
                  e,
                  column.field,
                  formstate,
                  setFormstate,
                  column.type
                )
              }
              type={column.type ?? "text"}
            />
          )}
        </FilterBoxInputAndLabel>
      );
    });
  };
  return (
    <FilterContainer filterActive={isFilterOpen}>
      <FlexBox>
        <h3>Filter</h3>
        <CloseImg
          src={CloseIcon}
          alt=""
          onClick={() => setIsFilterOpen(false)}
        />
      </FlexBox>
      <FilterBoxInputContainer>{displayFields()}</FilterBoxInputContainer>
      <ResetButtonContainer>
        <PlainButton onClick={handleReset}>
          <PlainText>Reset</PlainText>
        </PlainButton>
        <ColoredButton onClick={handleFilter}>
          <ColoredText>Filter</ColoredText>
        </ColoredButton>
      </ResetButtonContainer>
    </FilterContainer>
  );
};
