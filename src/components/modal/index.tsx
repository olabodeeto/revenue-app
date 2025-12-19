import { getEmailFields, isEmptyObject, onChangeFn } from "../../utils/format";
import Button from "../button";
import InputBox from "../inputBox";
import {
  CLBox,
  MDAContent,
  MDAFormBox,
  MDAImage,
  MDAInputBox,
  MDAInputBoxText,
  MDAMHead,
  MDAModal,
  MDATitle,
  RselectBox,
} from "./styled";
import CloseIcon from "../../assets/icons/close.svg";
import { FormControlLabel, Switch } from "@mui/material";
import React, { useEffect, useState } from "react";

const CustModal = ({
  open,
  startFormstate,
  setFormstate,
  errorstate,
  setErrorstate,
  handleClose,
  loading,
  handleSubmit,
  title,
  arrInput,
  inputWidth = "100%",
  flexWrap = false,
  flexDirection = "column",
  inputBoxStyle = {},
  inputBoxInputStyle = {},
  triggerItems = [],
  fullTitle = false,
}: any) => {
  const [fstate, setFstate] = useState(startFormstate ?? {});
  const [erstate, setErstate] = useState(errorstate ?? {});
  const submitHandler = () => handleSubmit(fstate);

  console.log(fstate, "fstate");

  useEffect(() => {
    setFstate(startFormstate ?? {});
  }, [startFormstate]);

  return (
    <MDAModal open={open} onClose={handleClose}>
      <MDAContent>
        <MDAMHead>
          <MDATitle>
            {fullTitle ? title : `${fstate?.id ? "Edit" : "Create"} ${title}`}
          </MDATitle>
          <MDAImage src={CloseIcon} onClick={handleClose} />
        </MDAMHead>
        <MDAFormBox
          style={inputBoxStyle}
          flexDirection={flexDirection}
          flexWrap={flexWrap}
        >
          {arrInput.map((el: any, idx: number) => {
            if (el.type === "switch") {
              return (
                <MDAInputBox
                  inputWidth={inputWidth}
                  style={{ ...inputBoxInputStyle, width: "100%" }}
                >
                  <FormControlLabel
                    control={<Switch checked={!!fstate[el.name]} />}
                    label={el?.title}
                    onChange={() => {
                      setFstate({
                        ...fstate,
                        [el.name]: !fstate[el.name],
                      });
                      if (triggerItems.includes(el.name))
                        setFormstate({
                          ...fstate,
                          [el.name]: !fstate[el.name],
                        });
                    }}
                    defaultChecked={!!fstate[el.name]}
                  />
                </MDAInputBox>
              );
            }
            return (
              <MDAInputBox inputWidth={inputWidth} style={inputBoxInputStyle}>
                {el.selectAll ? (
                  <RselectBox>
                    <MDAInputBoxText>{el.title}</MDAInputBoxText>
                    <CLBox
                      onClick={() =>
                        setFstate({ ...fstate, [el.name]: el.options })
                      }
                    >
                      Select All
                    </CLBox>
                  </RselectBox>
                ) : (
                  <MDAInputBoxText>{el.title}</MDAInputBoxText>
                )}

                <InputBox
                  onChange={(e: any) => {
                    onChangeFn(
                      e,
                      el.name,
                      fstate,
                      setFstate,
                      el.type,
                      setErstate,
                      erstate
                    );
                    if (triggerItems.includes(el.name)) {
                      setFormstate({
                        ...fstate,
                        [el.name]: e.target.value,
                      });
                    }
                  }}
                  errorText={errorstate[el.name]}
                  fullWidth
                  options={el.options}
                  value={fstate[el.name] ?? ""}
                  type={el.type}
                />
              </MDAInputBox>
            );
          })}

          <Button
            onClick={submitHandler}
            buttonText={`${fstate?.id ? "Update" : "Create"}`}
            loading={loading}
            normal
            disabled={isEmptyObject(
              fstate,
              arrInput instanceof Array
                ? arrInput
                    .filter((el) => el.required === undefined || !!el.required)
                    .map((el) => el.name)
                : [],
              getEmailFields(arrInput)
            )}
          />
        </MDAFormBox>
      </MDAContent>
    </MDAModal>
  );
};

export default React.memo(CustModal);
