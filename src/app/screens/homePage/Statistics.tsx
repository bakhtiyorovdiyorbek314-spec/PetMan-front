import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";
import StorefrontIcon from "@mui/icons-material/Storefront";
import InventoryIcon from "@mui/icons-material/Inventory2";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Divider from "../../components/divider";

/** 0 dan `end` gacha sanaydigan hook */
function useCountUp(end: number, start: boolean, duration = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setValue(end);
      return;
    }

    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(end * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, start, duration]);

  return value;
}

interface StatItemProps {
  end: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
  start: boolean;
}

function StatItem({ end, suffix = "", label, icon, start }: StatItemProps) {
  const value = useCountUp(end, start);
  return (
    <Stack className="static-box">
      <Box className="static-icon">{icon}</Box>
      <Box className="static-num">
        {value}
        {suffix}
      </Box>
      <Box className="static-text">{label}</Box>
    </Stack>
  );
}

export default function Statistics() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // faqat bir marta
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={"static-frame"} ref={ref}>
      <Container>
        <Stack className="info">
          <StatItem
            end={12}
            label="Pet Brands"
            icon={<StorefrontIcon />}
            start={inView}
          />
          <Divider height="64" width="2" bg="#e03e6f" />
          <StatItem
            end={8}
            label="Years Experience"
            icon={<PetsIcon />}
            start={inView}
          />
          <Divider height="64" width="2" bg="#e03e6f" />
          <StatItem
            end={50}
            suffix="+"
            label="Products"
            icon={<InventoryIcon />}
            start={inView}
          />
          <Divider height="64" width="2" bg="#e03e6f" />
          <StatItem
            end={200}
            suffix="+"
            label="Happy Customers"
            icon={<FavoriteIcon />}
            start={inView}
          />
        </Stack>
      </Container>
    </div>
  );
}
