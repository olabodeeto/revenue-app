import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { STab, TabsBox } from "./styled";
import AccountSettings from "./accountSettings";
import LoginSecurity from "./loginSecurity";
import Roles from "./roles";
import { useParams } from "react-router-dom";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function Settings() {
  const { id: paramId } = useParams();
  const [value, setValue] = React.useState(paramId ? parseInt(paramId) : 0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <TabsBox>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          textColor="inherit"
          // @ts-ignore
          indicatorColor=""
        >
          <STab
            label="Account Setting"
            {...a11yProps(0)}
            active={value === 0}
          />
          <STab
            label="Login & Security"
            {...a11yProps(1)}
            active={value === 1}
          />
          <STab
            label="Roles and Permission"
            {...a11yProps(2)}
            active={value === 2}
          />
        </Tabs>
      </TabsBox>
      <CustomTabPanel value={value} index={0}>
        <AccountSettings />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <LoginSecurity />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Roles />
      </CustomTabPanel>
    </Box>
  );
}
