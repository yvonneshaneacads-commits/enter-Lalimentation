"use client";

import { useEffect, useState } from "react";

import { FoodArt, coverFor } from "@/components/kitchen/food-art";
import { getPhotoUrl } from "@/lib/cloud/kitchen";
import type { Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

export function usePhotoUrl(path?: string) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    if (!path) {
      setUrl(null);
      return () => {
        alive = false;
      };
    }
    getPhotoUrl(path).then((next) => {
      if (alive) setUrl(next);
    });
    return () => {
      alive = false;
    };
  }, [path]);

  return url;
}

type RecipeCoverProps = {
  recipe: Pick<Recipe, "id" | "title" | "imagePath">;
  className?: string;
  imageClassName?: string;
  alt?: string;
};

export function RecipeCover({ recipe, className, imageClassName, alt }: RecipeCoverProps) {
  const url = usePhotoUrl(recipe.imagePath);
  const cover = coverFor(recipe.id);

  return (
    <div className={cn("h-full w-full overflow-hidden", className)}>
      {url ? (
        <img
          src={url}
          alt={alt ?? recipe.title}
          width={800}
          height={600}
          loading="lazy"
          crossOrigin="anonymous"
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      ) : (
        <FoodArt variant={cover.variant} accent={cover.accent} />
      )}
    </div>
  );
}
