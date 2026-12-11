import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { usePhotoAlbums } from "./use-photo-albums";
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
  const { managePhotoOnAlbum } = usePhotoAlbums();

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
        await managePhotoOnAlbum(photo.id, payload.albumsIds);
      }

      queryClient.invalidateQueries({ queryKey: ["photos"] });

      toast.success("Foto criada com sucesso");
    } catch (error) {
      toast.error("Erro ao criar foto");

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
