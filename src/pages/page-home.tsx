import { useAlbums } from "../contexts/albums/hooks/use-albums";
import { usePhotos } from "../contexts/photos/hooks/use-photos";
import { PhotosList } from "../contexts/photos/components/photos-list";
import { Container } from "../components/container";
import { AlbumsFilter } from "../contexts/albums/components/albums-filter";

export function PageHome() {
  const { albums, isLoadingAlbums } = useAlbums();
  const { photos, isLoadingPhotos } = usePhotos();

  return (
    <Container>
      <AlbumsFilter
        albums={albums}
        isLoadingAlbums={isLoadingAlbums}
        className="mb-9"
      />
      <PhotosList photos={photos} isLoadingPhotos={isLoadingPhotos} />
    </Container>
  );
}
