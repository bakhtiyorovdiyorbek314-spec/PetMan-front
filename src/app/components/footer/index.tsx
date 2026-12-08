import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Footers = styled.div`
  width: 100%;
  height: 590px;
  display: flex;
  background: #010aab;
  background-size: cover;
`;

export default function Footer() {
  const authMember = null;

  return (
    <Footers>
      <Container>
        <Stack flexDirection={"row"} sx={{ mt: "94px" }}>
          <Stack flexDirection={"column"} style={{ width: "340px" }}>
            <Box>
              <img width={"100px"} src={"/icons/favicon.png"} />
            </Box>
            <Box className={"foot-desc-txt"}>
              Focusing on cute toys, stylish accessories, and everyday
              essentials for cats and dogs, PetMan aims to make every pet owner
              and their furry friend happy. PetMan creates a joyful world for
              your pets with carefully chosen products and lots of love.
            </Box>
            <Box className="sns-context">
              <img src={"/icons/facebook.svg"} />
              <img src={"/icons/twitter.svg"} />
              <img src={"/icons/instagram.svg"} />
              <img src={"/icons/youtube.svg"} />
            </Box>
          </Stack>
          <Stack sx={{ ml: "288px" }} flexDirection={"row"}>
            {/* <Stack>
              <Box>
                <Box className={"foot-category-title"}>Sections</Box>
                <Box className={"foot-category-link"}>
                  <Link to="/">Home</Link>
                  <Link to="/products">Products</Link>
                  {authMember && <Link to="/orders">Orders</Link>}
                  <Link to="/help">Help</Link>
                </Box>
              </Box>
            </Stack> */}
            <Stack sx={{ ml: "100px" }}>
              <Box>
                <Box className={"foot-category-title"}>About us</Box>
                <Box
                  flexDirection={"column"}
                  sx={{ mt: "20px" }}
                  className={"foot-category-link"}
                  justifyContent={"space-between"}
                >
                  <Box flexDirection={"row"} className={"find-us"}>
                    <span>Location:</span>
                    <div>South Korea ,Suwon</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>Contact:</span>
                    <div>+8210 77657077</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>Email:</span>
                    <div>bakhtiyorovdiyorbek314@gmail.com</div>
                  </Box>
                  {/* <Box className={"find-us"}>
                    <span>H.</span>
                    <div> 24 hours available</div>
                  </Box> */}
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>
        <Stack
          style={{
            border: "1px solid #C5C8C9",
            width: "100%",
            opacity: "0.2",
          }}
          sx={{ mt: "80px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © Copyright Deen Production, All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}
