import { useAlbums } from "../contexts/albums/hooks/use-albums";
import { Container } from "../components/container";
import { AlbumsFilter } from "../contexts/albums/components/albums-filter";
import { PhotosList } from "../contexts/photos/components/photos-list";

export function PageHome() {
  const { albums, isLoadingAlbums } = useAlbums();

  return (
    <Container>
      <AlbumsFilter
        albums={albums}
        isLoadingAlbums={isLoadingAlbums}
        className="mb-9"
      />
      <PhotosList
        photos={[
          {
            id: "123",
            title: "Torre",
            imageId: "portrait-tower.png",
            albums: [
              { id: "a", title: "Viagem" },
              { id: "b", title: "Fotografia" },
              { id: "c", title: "Cidade" },
            ],
          },
        ]}
      />
    </Container>
  );
}
