"use client";

import { Tooltip } from "@ariakit/react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "../Button";
import { IconChevronLeft, IconChevronRight, IconEdit02 } from "../icons";
import { Typography } from "../Typography";

type CarouselItem = {
  src: string;
  description?: string;
};

interface CarouselProps {
  items: CarouselItem[];
}

export const Carousel = ({ items }: CarouselProps) => {
  const [viewportRef, api] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  const current = items[index];
  const total = items.length;

  return (
    <div className="relative">
      <div ref={viewportRef} className="overflow-hidden rounded-sm">
        <div className="flex">
          {items.map((item) => (
            <div
              key={item.src}
              className="relative w-full h-[88vh] min-w-0 shrink-0 grow-0 basis-full"
            >
              <Image
                src={item.src}
                alt={item.description || ""}
                fill
                sizes="100vw"
                className="object-cover rounded-sm"
              />
            </div>
          ))}
        </div>
      </div>

      <Button
        onClick={() => api?.scrollPrev()}
        leftIcon={<IconChevronLeft />}
        variant="ghost"
        tone="secondary"
        className="absolute left-space-xl top-1/2 -translate-y-1/2"
      ></Button>
      <Button
        onClick={() => api?.scrollNext()}
        leftIcon={<IconChevronRight />}
        variant="ghost"
        tone="secondary"
        className="absolute right-space-xl top-1/2 -translate-y-1/2"
      ></Button>

      <Typography.Heading
        size="sm"
        className="absolute bottom-space-xl right-space-xl text-body-sm text-secondary"
      >
        {pad(index + 1)}
        <span className="text-carousel-progress-counter-muted-color">
          {" "}
          / {pad(total)}
        </span>
      </Typography.Heading>

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-carousel-track bg-carousel-progress-track-color"
      >
        <div
          className="h-full bg-carousel-progress-fill-color transition-[width] duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      {current.description && (
        <Tooltip content={current.description}>
          <Button leftIcon={<IconEdit02 />} />
        </Tooltip>
      )}
    </div>
  );
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}
