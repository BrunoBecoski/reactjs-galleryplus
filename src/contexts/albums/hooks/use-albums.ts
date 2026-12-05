import { useQuery } from "@tanstack/react-query";

import { fetcher } from "../../../helpers/api";
import type { AlbumType } from "../models/album";

export function useAlbums() {
  const { data, isLoading } = useQuery<AlbumType[]>({
    queryKey: ["albums"],
    queryFn: () => fetcher("/albums"),
  });

  return {
    albums: data || [],
    isLoadingAlbums: isLoading,
  };
}
