import React from "react";
import { Box, ImageList, ImageListItem, useMediaQuery, useTheme } from "@mui/material";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const historical = import.meta.glob("./assets/historical/*.jpg", {
  eager: true,
  import: "default",
});

const tileData = [
  {
    img: historical["./assets/historical/tyne_bridge_01.jpg"],
    title: "Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/swing_bridge_01.jpg"],
    title: "Swing Bridge",
    author: "author",
    cols: 2
  },
  {
    img: historical["./assets/historical/swing_bridge_02.jpg"],
    title: "Swing Bridge",
    author: "author",
    cols: 1
  },

  {
    img: historical["./assets/historical/tyne_bridge_02.jpg"],
    title: "Tyne Bridge",
    author: "author",
    cols: 2
  },
  {
    img: historical["./assets/historical/tyne_bridge_03.jpg"],
    title: "Tyne Bridge",
    author: "author",
    cols: 2
  },
  {
    img: historical["./assets/historical/redheugh_bridge_01.jpg"],
    title: "Redheugh Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/queen_elizabeth_ii_metro_bridge_01.jpg"],
    title: "Queen Elizabeth II Metro Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_01.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_02.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_03.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/tyne_bridge_04.jpg"],
    title: "Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/old_tyne_bridge_01.jpg"],
    title: "Old Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_04.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/old_tyne_bridge_02.jpg"],
    title: "Old Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/old_tyne_bridge_03.jpg"],
    title: "Old Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_05.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/high_level_bridge_06.jpg"],
    title: "High Level Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/old_redheugh_bridge_01.jpg"],
    title: "Old Redheugh Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/tyne_bridge_05.jpg"],
    title: "Tyne Bridge",
    author: "author",
    cols: 1
  },
  {
    img: historical["./assets/historical/king_edward_vii_01.jpg"],
    title: "King Edward VII Bridge",
    author: "author",
    cols: 1
  }
];

export default function ImageGridList() {
  const theme = useTheme();
  const matchesSmall = useMediaQuery(theme.breakpoints.up("sm"));
  const matchesMedium = useMediaQuery(theme.breakpoints.up("md"));
  const [selectedIndex, setSelectedIndex] = React.useState(-1);

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-around",
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      <ImageList
        sx={{ m: 0, width: "100%" }}
        cols={matchesSmall ? (matchesMedium ? 5 : 4) : 2}
        gap={0}
        rowHeight={matchesSmall ? (matchesMedium ? 240 : 180) : 120}
      >
        {tileData.map((tile, i) => (
          <ImageListItem key={tile.img}>
            <img
              src={tile.img}
              alt={tile.title}
              loading="lazy"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedIndex(i)}
            />
          </ImageListItem>
        ))}
      </ImageList>

      <Lightbox
        open={selectedIndex >= 0}
        index={selectedIndex}
        close={() => setSelectedIndex(-1)}
        slides={tileData.map((d) => ({ src: d.img, alt: d.title }))}
      />
    </Box>
  );
}
