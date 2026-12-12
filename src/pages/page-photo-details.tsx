import React from "react";
import { useParams } from "react-router";

import { usePhoto } from "../contexts/photos/hooks/use-photo";
import { useAlbums } from "../contexts/albums/hooks/use-albums";
import { Text } from "../components/text";
import { Container } from "../components/container";
import { Skeleton } from "../components/skeleton";
import { PhotosNavigator } from "../contexts/photos/components/photos-navigator";
import { ImagePreview } from "../components/image-preview";
import { Button } from "../components/button";
import { AlbumsListSelectable } from "../contexts/albums/components/albums-list-selectable";

export function PagePhotoDetails() {
  const { id } = useParams();
  const { photo, previousPhotoId, nextPhotoId, isLoadingPhoto, deletePhoto } =
    usePhoto(id);

  const { albums, isLoadingAlbums } = useAlbums();

  const [isDeletingPhoto, setIsDeletingPhoto] = React.useTransition();

  function handleDeletePhoto() {
    setIsDeletingPhoto(async () => {
      await deletePhoto(photo!.id);
    });
  }

  if (!isLoadingPhoto && !photo) {
    return (
      <div className="flex justify-center items-center h-full">
        <Text variant="paragraph-large">Nenhuma foto encontrada</Text>
      </div>
    );
  }

  return (
    <Container>
      <header className="flex items-center justify-between gap-8 mb-8">
        {!isLoadingPhoto ? (
          <>
            <Text as="h2" variant="heading-large">
              {photo?.title}
            </Text>
          </>
        ) : (
          <Skeleton className="w-48 h-8" />
        )}
        <PhotosNavigator
          previousPhotoId={previousPhotoId}
          nextPhotoId={nextPhotoId}
          loading={isLoadingPhoto}
        />
      </header>

      <div className="grid grid-cols-[22rem_1fr] gap-24">
        <div className="space-y-3">
          {!isLoadingPhoto ? (
            <ImagePreview
              src={`${import.meta.env.VITE_IMAGES_URL}/${photo?.imageId}`}
              title={photo.title}
              imageClassName="size-88"
            />
          ) : (
            <Skeleton className="size-88" />
          )}
          {!isLoadingPhoto ? (
            <Button
              variant="destructive"
              onClick={handleDeletePhoto}
              disabled={isDeletingPhoto}
              handling={isDeletingPhoto}
            >
              {isDeletingPhoto ? "Excluindo..." : "Excluir"}
            </Button>
          ) : (
            <Skeleton className="w-20 h-10" />
          )}
        </div>

        <div className="p-3 ">
          <Text as="h3" variant="heading-medium" className="mb-6">
            Álbuns
          </Text>

          <AlbumsListSelectable
            isLoadingAlbums={isLoadingAlbums}
            albums={albums}
            photo={photo}
          />
        </div>
      </div>
    </Container>
  );
}
