 import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

import {
  addFavorite,
  removeFavorite,
  checkFavorite,
} from "@/api/favorite";

interface Props {
  propertyId: string;
}

export default function FavoriteButton({ propertyId }: Props) {
  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await checkFavorite(propertyId);
        setFavorite(res);
      } catch (error) {
        console.error("Failed to check favorite:", error);
      }
    }

    load();
  }, [propertyId]);

  async function toggleFavorite() {
    if (loading) return;

    try {
      setLoading(true);

      if (favorite) {
        await removeFavorite(propertyId);
        setFavorite(false);
      } else {
        await addFavorite(propertyId);
        setFavorite(true);
      }
    } catch (error) {
      console.error("Failed to update favorite:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={toggleFavorite}
      disabled={loading}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      className="rounded-full bg-white p-2 shadow transition hover:scale-110 disabled:opacity-50"
    >
      <Heart
        size={22}
        fill={favorite ? "#ef4444" : "transparent"}
        className={favorite ? "text-red-500" : "text-gray-500"}
      />
    </button>
  );
}