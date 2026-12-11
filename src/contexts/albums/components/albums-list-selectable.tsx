import React from "react";

import { usePhotoAlbums } from "../../photos/hooks/use-photo-albums";
import { Divider } from "../../../components/divider";
import { InputCheckbox } from "../../../components/input-checkbox";
import { Skeleton } from "../../../components/skeleton";
import { Text } from "../../../components/text";
import type { PhotoType } from "../../photos/models/photo";
import type { AlbumType } from "../models/album";

interface AlbumsListSelectableProps {
  photo: PhotoType;
  albums: AlbumType[];
  isLoadingAlbums?: boolean;
}

export function AlbumsListSelectable({
  photo,
  albums,
  isLoadingAlbums,
}: AlbumsListSelectableProps) {
  const { managePhotoOnAlbum } = usePhotoAlbums();
  const [isUpdatingPhotoAlbums, setIsUpdatingPhotoAlbums] =
    React.useTransition();

  function isChecked(albumId: string) {
    return photo?.albums?.some((album) => album.id === albumId);
  }

  async function handlePhotoOnAlbums(albumId: string) {
    let albumIds = [];

    if (isChecked(albumId)) {
      albumIds = photo.albums
        .filter((album) => album.id !== albumId)
        .map((album) => album.id);
    } else {
      albumIds = [...photo.albums.map((album) => album.id), albumId];
    }

    setIsUpdatingPhotoAlbums(async () => {
      await managePhotoOnAlbum(photo.id, albumIds);
    });
  }

  return (
    <ul className="flex flex-col gap-4">
      {!isLoadingAlbums &&
        photo &&
        albums.length > 0 &&
        albums.map((album, index) => (
          <li key={album.id}>
            <div className="flex items-center justify-between gap-1">
              <Text variant="paragraph-large" className="truncate">
                {album.title}
              </Text>
              <InputCheckbox
                defaultChecked={isChecked(album.id)}
                onChange={() => handlePhotoOnAlbums(album.id)}
                disabled={isUpdatingPhotoAlbums}
              />
            </div>
            {index !== albums.length - 1 && <Divider className="mt-4" />}
          </li>
        ))}

      {isLoadingAlbums &&
        Array.from({ length: 5 }).map((_, index) => (
          <li key={`albums-list-${index}`}>
            <Skeleton className="h-10" />
          </li>
        ))}
    </ul>
  );
}
