import { useParams } from "react-router";

import { Text } from "../components/text";
import { Container } from "../components/container";
import { Skeleton } from "../components/skeleton";
import { PhotosNavigator } from "../contexts/photos/components/photos-navigator";
import type { PhotoType } from "../contexts/photos/models/photo";

export function PagePhotoDetails() {
  const { id } = useParams();

  const isLoadingPhoto = false;
  const photo = {
    id: "123",
    title: "Torre",
    imageId: "portrait-tower.png",
    albums: [
      { id: "a", title: "Viagem" },
      { id: "b", title: "Fotografia" },
      { id: "c", title: "Cidade" },
    ],
  } as PhotoType;

  return (
    <Container>
      <header className="flex items-center justify-between gap-8 mb-8">
        {!isLoadingPhoto ? (
          <>
            <Text variant="heading-large">{photo?.title}</Text>
          </>
        ) : (
          <Skeleton className="w-48 h-8" />
        )}
        <PhotosNavigator />
      </header>
    </Container>
  );
}
