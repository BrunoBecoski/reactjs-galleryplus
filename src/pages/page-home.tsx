import { Container } from "../components/container";
import { PhotoWidget } from "../contexts/photos/components/photo-widget";
import type { PhotoType } from "../contexts/photos/models/photo";

export function PageHome() {
  return (
    <Container>
      <div className="grid grid-cols-4 gap-9">
        <PhotoWidget
          photo={{
            id: "123",
            title: "Teste",
            imageId: "portrait-tower.png",
            albums: [
              { id: "231", title: "Album 1" },
              { id: "213", title: "Album 2" },
              { id: "312", title: "Album 3" },
            ],
          }}
        />

        <PhotoWidget photo={{} as PhotoType} loading />

        <PhotoWidget
          photo={{
            id: "321",
            title: "Teste",
            imageId: "portrait-tower.png",
            albums: [
              { id: "231", title: "Album 1" },
              { id: "213", title: "Album 2" },
              { id: "312", title: "Album 3" },
            ],
          }}
        />

        <PhotoWidget photo={{} as PhotoType} loading />
      </div>
    </Container>
  );
}
