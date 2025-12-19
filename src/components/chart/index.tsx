import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import {
  ChartBoxTop,
  ChartContainer,
  ChartDot,
  ChartDotTitle,
  ChartHeader,
  ChartLegend,
  ChartTitle,
  SelectBox,
} from "./styled";
import { MenuItem, Select } from "@mui/material";
// @ts-ignore
// import faker from "faker";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const xAxis = (filterBy: string) => {
  let dataLb: any = [];
  let today = new Date();
  switch (filterBy) {
    case "year":
      dataLb = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      dataLb = dataLb.slice(0, today.getMonth() + 1);
      return dataLb;
    case "month":
      for (let i = 1; i <= today.getDate(); i++) {
        dataLb.push(i);
      }
      return dataLb;

    default:
      return (dataLb = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ]);
  }
};

const yAxis = (filterBy: string, data: number[], dataX: string[]) => {
  let dataLb = xAxis(filterBy);
  let dataY = [];
  switch (filterBy) {
    case "year":
    case "month":
      dataX = dataX.map((elm) => {
        let elmArr = elm.split("-");
        return elmArr[elmArr.length - 1];
      });
  }
  for (let i = 0; i < dataLb.length; i++) {
    switch (filterBy) {
      case "year":
      case "month":
        let findValIndex = dataX.findIndex((elm) => Number(elm) === i);
        dataY.push(findValIndex === -1 ? 0 : data[findValIndex]);
        break;
      default:
        dataY.push(data[i] ?? 0);
    }
  }
};

export default ({ filterBy, setfilterBy, filterArr, analyState }: any) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        // position: "top" as const,
        display: false,
      },
      // title: {
      //   display: true,
      //   text: "Chart.js Line Chart",
      // },
    },
  };

  const labels = xAxis(filterBy);

  const dataCompleted =
    (analyState?.datasets instanceof Array &&
      analyState.datasets.find((elm: any) =>
        String(elm?.label).toLowerCase().includes("completed")
      )?.data) ??
    [];
  const dataFailed =
    (analyState?.datasets instanceof Array &&
      analyState.datasets.find((elm: any) =>
        String(elm?.label).toLowerCase().includes("failed")
      )?.data) ??
    [];

  const data = {
    labels,
    datasets: [
      {
        label: "Failed",
        data: yAxis(filterBy, dataFailed, analyState?.labels ?? []),
        // data: labels.map(() => Math.floor(1 + Math.random() * 1000)),
        // data: [],
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
      {
        label: "Completed",
        // data: labels.map(() => Math.floor(1 + Math.random() * 1000)),
        // data: [],
        data: yAxis(filterBy, dataCompleted, analyState?.labels ?? []),

        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>Transaction Details</ChartTitle>
        <ChartBoxTop>
          <ChartLegend>
            <ChartDot bgColor="#009E60" />
            <ChartDotTitle>Revenue Influx</ChartDotTitle>
          </ChartLegend>
          <ChartLegend>
            <ChartDot bgColor="#FD3B3B" />
            <ChartDotTitle>Failed R.evenue Payment</ChartDotTitle>
          </ChartLegend>
        </ChartBoxTop>
        <SelectBox
          value={filterBy}
          onChange={(e) => setfilterBy(e.target.value)}
          displayEmpty
          // inputProps={{ 'aria-label': 'Without label' }}
        >
          {filterArr.map((fl: any) => (
            <MenuItem key={fl.name} value={fl.name}>
              {fl.title}
            </MenuItem>
          ))}
        </SelectBox>
      </ChartHeader>
      <Line options={options} data={data} />
    </ChartContainer>
  );
};
