import { useQuery, useQueryClient } from "@tanstack/react-query";

import { api, fetcher } from "../../../helpers/api";
import type { PhotoType } from "../models/photo";
import type { PhotoNewFormSchemaType } from "../schemas";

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

  const queryClient = useQueryClient();

  async function createPhoto(payload: PhotoNewFormSchemaType) {
    try {
      const { data: photo } = await api.post<PhotoType>("/photos", {
        title: payload.title,
      });

      await api.post(
        `/photos/${photo.id}/image`,
        {
          file: payload.file[0],
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (payload.albumsIds && payload.albumsIds.length > 0) {
        await api.put(`/photos/${photo.id}/albums`, {
          albumsIds: payload.albumsIds,
        });
      }

      queryClient.invalidateQueries({ queryKey: ["photos"] });
    } catch (error) {
      throw error;
    }
  }

  return {
    photo: data,
    previousPhotoId: data?.previousPhotoId,
    nextPhotoId: data?.nextPhotoId,
    isLoadingPhoto: isLoading,
    createPhoto,
  };
}
