import { useParams } from "react-router";

import { useAlbums } from "../contexts/albums/hooks/use-albums";
import { Text } from "../components/text";
import { Container } from "../components/container";
import { Skeleton } from "../components/skeleton";
import { PhotosNavigator } from "../contexts/photos/components/photos-navigator";
import { ImagePreview } from "../components/image-preview";
import { Button } from "../components/button";
import { AlbumsListSelectable } from "../contexts/albums/components/albums-list-selectable";
import type { PhotoType } from "../contexts/photos/models/photo";

export function PagePhotoDetails() {
  const { id } = useParams();

  const { albums, isLoadingAlbums } = useAlbums();

  const isLoadingPhoto = false;

  const photo = {
    id: "123",
    title: "Torre",
    imageId: "portrait-tower.png",
    albums,
  } as PhotoType;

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
        <PhotosNavigator loading={isLoadingPhoto} />
      </header>

      <div className="grid grid-cols-[22rem_1fr] gap-24">
        <div className="space-y-3">
          {!isLoadingPhoto ? (
            <ImagePreview
              src={`/images/${photo?.imageId}`}
              title={photo.title}
              imageClassName="size-88"
            />
          ) : (
            <Skeleton className="size-88" />
          )}
          {!isLoadingPhoto ? (
            <Button variant="destructive">Excluir</Button>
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
