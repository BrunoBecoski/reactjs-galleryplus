import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { api } from "../../../helpers/api";
import { usePhotos } from "../../photos/hooks/use-photos";
import { usePhotoAlbums } from "../../photos/hooks/use-photo-albums";
import type { AlbumType } from "../models/album";
import type { AlbumNewFormSchemaType } from "../schemas";

export function useAlbum() {
  const queryClient = useQueryClient();
  const { photos } = usePhotos();
  const { managePhotoOnAlbum } = usePhotoAlbums();

  async function createAlbum(payload: AlbumNewFormSchemaType) {
    try {
      const { data: album } = await api.post<AlbumType>("/albums", {
        title: payload.title,
      });

      if (payload.photosIds && payload.photosIds.length > 0) {
        await Promise.all(
          payload.photosIds.map((photoId) => {
            const photoAlbumsIds =
              photos
                .find((photo) => photo.id === photoId)
                ?.albums?.map((album) => album.id) || [];

            return managePhotoOnAlbum(photoId, [...photoAlbumsIds, album.id]);
          }),
        );
      }

      queryClient.invalidateQueries({ queryKey: ["albums"] });
      queryClient.invalidateQueries({ queryKey: ["photos"] });

      toast.success("Álbum criado com sucesso");
    } catch (error) {
      toast.error("Erro ao criar álbum");

      throw error;
    }
  }

  return {
    createAlbum,
  };
}
