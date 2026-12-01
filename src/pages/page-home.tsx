import { Container } from "../components/container";
import { AlbumsFilter } from "../contexts/albums/components/albums-filter";
import { PhotosList } from "../contexts/photos/components/photos-list";

export function PageHome() {
  return (
    <Container>
      <AlbumsFilter
        albums={[
          { id: "a", title: "Viagem" },
          { id: "b", title: "Fotografia" },
          { id: "c", title: "Cidade" },
        ]}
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
