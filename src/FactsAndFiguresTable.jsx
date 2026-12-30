import React from "react";
import {
  CssBaseline,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  columnVisibilityFeature,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

const BAR_COLOR = "rgb(98,158,215)";

function formatNumber(num) {
  return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
}

function Bar({ value, max, label = formatNumber(value), labelFlex = "0 0 30px", showBar = true }) {
  const proportion = (100 * value) / max;

  return (
    <div style={{ display: "flex" }}>
      <div style={{ flex: labelFlex, paddingRight: "6px" }}>{label}</div>
      {showBar && (
        <div
          style={{
            flex: "1 1 auto",
            height: "16px",
            backgroundColor: "#dadada",
            borderRadius: "2px",
          }}
        >
          <div
            style={{
              width: `${proportion}%`,
              height: "100%",
              backgroundColor: BAR_COLOR,
              borderRadius: "2px",
              transition: "all .2s ease-out",
            }}
          />
        </div>
      )}
    </div>
  );
}

function createData(name, opened, length, span, cost) {
  return { name, opened, length, span, cost };
}

const data = [
  createData(
    "Gateshead Millenium Bridge",
    2001,
    126,
    105,
    1000 * Math.floor(35743162 / 1000)
  ), // 22 000 000
  createData(
    "Tyne Bridge",
    1928,
    389,
    161,
    1000 * Math.floor(74053333 / 1000)
  ), // 12 000 000
  createData(
    "Swing Bridge",
    1876,
    171,
    85,
    1000 * Math.floor(27203265 / 1000)
  ), // 240 000
  createData(
    "High Level Bridge",
    1849,
    407,
    38,
    1000 * Math.floor(30328584 / 1000)
  ), // 243000
  createData(
    "Queen Elizabeth II Metro Bridge",
    1981,
    352,
    164,
    1000 * Math.floor(22592542 / 1000)
  ), // 6 000 000
  createData(
    "King Edward VII Bridge",
    1906,
    350,
    91,
    1000 * Math.floor(59720430 / 1000)
  ), // 500 000
  createData(
    "Redheugh Bridge",
    1983,
    897,
    160,
    1000 * Math.floor(50882661 / 1000)
  ) // 15 350 000
];


const features = tableFeatures({
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
});

function FactsAndFiguresTable() {
  const theme = useTheme();
  const matchesSmall = useMediaQuery(theme.breakpoints.up("sm"));
  const matchesMedium = useMediaQuery(theme.breakpoints.up("md"));

  const columns = React.useMemo(
    () => [
      { header: "Bridge", accessorKey: "name" },
      { header: "Opened", accessorKey: "opened" },
      {
        header: "Total length (m)",
        accessorKey: "length",
        cell: ({ getValue }) => <Bar value={getValue()} max={897} />,
      },
      {
        header: "Longest span (m)",
        accessorKey: "span",
        cell: ({ getValue }) => <Bar value={getValue()} max={161} />,
      },
      {
        header: "Cost (£)",
        accessorKey: "cost",
        cell: ({ getValue }) => (
          <Bar
            value={getValue()}
            max={74053000}
            labelFlex="0 0 auto"
            showBar={matchesSmall}
          />
        ),
      },
    ],
    [matchesSmall]
  );

  const table = useTable({
    features,
    columns,
    data,
    sortDescFirst: false,
    state: {
      columnVisibility: { length: matchesSmall, span: matchesMedium },
    },
  });

  return (
    <div>
      <CssBaseline />
      <MuiTable size="small">
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableCell
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  sx={{ cursor: "pointer", userSelect: "none" }}
                >
                  <table.FlexRender header={header} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </div>
  );
}

export default FactsAndFiguresTable;
