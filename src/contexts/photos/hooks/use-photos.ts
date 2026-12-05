import { useQuery } from "@tanstack/react-query";

import { fetcher } from "../../../helpers/api";
import type { PhotoType } from "../models/photo";

export function usePhotos() {
  const { data, isLoading } = useQuery<PhotoType[]>({
    queryKey: ["photos"],
    queryFn: () => fetcher("/photos"),
  });

  return {
    photos: data || [],
    isLoadingPhotos: isLoading,
  };
}
