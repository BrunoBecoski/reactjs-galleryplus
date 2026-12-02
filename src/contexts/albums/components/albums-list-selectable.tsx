import { Divider } from "../../../components/divider";
import { InputCheckbox } from "../../../components/input-checkbox";
import { Skeleton } from "../../../components/skeleton";
import { Text } from "../../../components/text";
import type { PhotoType } from "../../photos/models/photo";
import type { AlbumType } from "../models/album";

interface AlbumsListSelectableProps {
  loading?: boolean;
  albums: AlbumType[];
  photo: PhotoType;
}

export function AlbumsListSelectable({
  loading,
  albums,
  photo,
}: AlbumsListSelectableProps) {
  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album.id === albumId);
  }

  function handlePhotoOnAlbums(albumId: string) {
    let albumIds = [];

    if (isChecked(albumId)) {
      albumIds = photo.albums
        .filter((album) => album.id !== albumId)
        .map((album) => album.id);
    } else {
      albumIds = [...photo.albums.map((album) => album.id), albumId];
    }

    console.log("Albums Ids:", albumIds);
  }

  return (
    <ul className="flex flex-col gap-4">
      {!loading &&
        albums.length > 0 &&
        albums.map((album, index) => (
          <li key={album.id}>
            <div className="flex items-center justify-between gap-1">
              <Text variant="paragraph-large" className="truncate">
                {album.title}
              </Text>
              <InputCheckbox
                defaultChecked={isChecked(album.id)}
                onClick={() => handlePhotoOnAlbums(album.id)}
              />
            </div>
            {index !== albums.length - 1 && <Divider className="mt-4" />}
          </li>
        ))}

      {loading &&
        Array.from({ length: 5 }).map((_, index) => (
          <li>
            <Skeleton className="h-10" />
          </li>
        ))}
    </ul>
  );
}
