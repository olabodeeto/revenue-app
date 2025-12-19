import { FormControlLabel } from "@mui/material";
import InputBox from "../../components/inputBox";
import {
  ContentSectionBox,
  ContentSectionBoxInner,
  ContentSectionBoxInnerInp,
  ContentSectionBoxInnerInpLbl,
  FullBox,
  SectionBox,
  TopSectionBox,
} from "./styled";
import { CheckBoxField, ChkBoxCont } from "./userStyled";

import { getListOfPermissions } from "../../utils/format";
let listOfPermissions = getListOfPermissions();

export default ({ fstate, setFstate, disabled }: any) => {
  return (
    <FullBox>
      <SectionBox>
        <TopSectionBox>Basic Info</TopSectionBox>
        <ContentSectionBox disabled={disabled}>
          <ContentSectionBoxInner>
            <ContentSectionBoxInnerInp>
              <ContentSectionBoxInnerInpLbl>
                User Role
              </ContentSectionBoxInnerInpLbl>
              {disabled ? (
                fstate?.roleName ?? ""
              ) : (
                <InputBox
                  disabled={disabled}
                  value={fstate?.roleName ?? ""}
                  onChange={(e: any) =>
                    setFstate({ ...fstate, roleName: e.target.value })
                  }
                />
              )}
            </ContentSectionBoxInnerInp>
            <ContentSectionBoxInnerInp>
              <ContentSectionBoxInnerInpLbl>
                Description
              </ContentSectionBoxInnerInpLbl>
              {disabled ? (
                fstate?.description ?? ""
              ) : (
                <InputBox
                  disabled={disabled}
                  value={fstate?.description ?? ""}
                  onChange={(e: any) =>
                    setFstate({ ...fstate, description: e.target.value })
                  }
                />
              )}
            </ContentSectionBoxInnerInp>
          </ContentSectionBoxInner>
        </ContentSectionBox>
      </SectionBox>
      <SectionBox>
        <TopSectionBox>Permission</TopSectionBox>
        <ContentSectionBox
          style={{
            overflow: "auto",
          }}
          disabled={disabled}
        >
          <ChkBoxCont style={{ pointerEvents: disabled ? "none" : undefined }}>
            {/* check box list */}
            {listOfPermissions.map((perm: any, index: number) =>
              disabled ? (
                fstate && !!fstate[perm?.value] ? (
                  <div key={`${index}CHk`}>{perm.label} </div>
                ) : null
              ) : (
                <FormControlLabel
                  disabled={disabled}
                  key={`${index}CHk`}
                  label={perm.label}
                  control={
                    <CheckBoxField
                      checked={fstate ? !!fstate[perm?.value] : false}
                      onChange={() => {
                        if (perm.value === "All") {
                          let obj: any = {};
                          for (let el of listOfPermissions)
                            obj[el.value] = !fstate["All"];
                          // console.log(obj);
                          setFstate({ ...fstate, ...obj });
                        } else {
                          setFstate({
                            ...fstate,
                            [perm.value]: !fstate[perm.value],
                            All: false,
                          });
                        }
                      }}
                    />
                  }
                />
              )
            )}
          </ChkBoxCont>
        </ContentSectionBox>
      </SectionBox>
    </FullBox>
  );
};
