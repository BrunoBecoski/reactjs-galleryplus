import { useQuery } from "@tanstack/react-query";

import { fetcher } from "../../../helpers/api";
import type { PhotoType } from "../models/photo";

interface PhotoDetailResponse extends PhotoType {
  previousPhotoId?: string;
  nextPhotoId?: string;
}

export function usePhoto(id?: string) {
  const { data, isLoading } = useQuery<PhotoDetailResponse>({
    queryKey: ["photo", id],
    queryFn: () => fetcher(`/photos/${id}`),
    enabled: !!id,
  });

  return {
    photo: data,
    previousPhotoId: data?.previousPhotoId,
    nextPhotoId: data?.nextPhotoId,
    isLoadingPhoto: isLoading,
  };
}
