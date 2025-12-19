import { useEffect, useState } from "react";
import Chart from "../../components/chart";
import {
  BackCard,
  BoxHeader,
  GridHead,
  InnerBox,
  InnerBox1,
  InnerBox1_1,
  InnerBox1_2,
  InnerBox1_2_Bx,
  InnerBox2,
  InnerBox2_1,
  InnerBox2_1_1,
  InnerBox2_1_1_bottomText,
  InnerBox2_1_1_topText,
  MiddleCard,
  TopCard,
} from "./styled";
import api from "../../utils/api";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { convertToAmount } from "../../utils/format";

interface Props {
  start: boolean;
}

const TopDashboard = ({ start }: Props) => {
  const [filterBy, setfilterBy] = useState("year");
  const user = useSelector((state: any) => state?.auth?.user);
  const [amountState, setAmountState] = useState<any>({});
  const [analyState, setAnalyState] = useState<any>({});

  const filterArr = [
    {
      title: "Year",
      name: "year",
    },
    {
      title: "Month",
      name: "month",
    },
    {
      title: "Week",
      name: "week",
    },
  ];

  const fetchRevOverview = async () => {
    try {
      let resp = await api.post(`/revenue-overview/${user?.businessId}`, {
        filterBy,
      });
      setAmountState(resp?.data);
    } catch (err) {
      toast.error(String(err));
    }
  };

  const fetchAnalytics = async () => {
    try {
      let resp = await api.post(`/transaction-analytics/${user?.businessId}`, {
        filterBy,
      });
      setAnalyState(resp?.data);
      console.log(resp);
    } catch (err) {
      toast.error(String(err));
    }
  };

  useEffect(() => {
    fetchRevOverview();
  }, [filterBy]);

  useEffect(() => {
    fetchAnalytics();
  }, [filterBy]);

  return (
    <GridHead item md={8}>
      <BoxHeader>
        <TopCard>
          <InnerBox>
            <InnerBox1>
              <InnerBox1_1>Revenue Overview</InnerBox1_1>
              <InnerBox1_2>
                {filterArr.map((fl, idx) => (
                  <InnerBox1_2_Bx
                    onClick={() => setfilterBy(fl.name)}
                    key={fl.name}
                    active={fl.name === filterBy}
                  >
                    This {fl.title}
                  </InnerBox1_2_Bx>
                ))}
              </InnerBox1_2>
            </InnerBox1>
          </InnerBox>
          <InnerBox2>
            <InnerBox2_1>
              <InnerBox2_1_1>
                <InnerBox2_1_1_topText>
                  Revenue Account balance
                </InnerBox2_1_1_topText>
                <InnerBox2_1_1_bottomText>
                  NGN {convertToAmount(amountState?.completedPayments)}
                </InnerBox2_1_1_bottomText>
              </InnerBox2_1_1>
              <InnerBox2_1_1 addPad>
                <InnerBox2_1_1_topText>Pending Payment</InnerBox2_1_1_topText>
                <InnerBox2_1_1_bottomText>
                  NGN {convertToAmount(amountState?.pendingPayments)}
                </InnerBox2_1_1_bottomText>
              </InnerBox2_1_1>
              <InnerBox2_1_1 addPad>
                <InnerBox2_1_1_topText>Failed Payment</InnerBox2_1_1_topText>
                <InnerBox2_1_1_bottomText>
                  NGN {convertToAmount(amountState?.failedPayments)}
                </InnerBox2_1_1_bottomText>
              </InnerBox2_1_1>
            </InnerBox2_1>
          </InnerBox2>
        </TopCard>
        <MiddleCard start={start}>&nbsp;</MiddleCard>
        <BackCard start={start}>&nbsp;</BackCard>
      </BoxHeader>

      <Chart
        filterBy={filterBy}
        setfilterBy={setfilterBy}
        filterArr={filterArr}
        analyState={analyState}
      />
    </GridHead>
  );
};

export default TopDashboard;
