import React from "react";
import cx from "classnames";

import { usePhotos } from "../../photos/hooks/use-photos";
import { Button } from "../../../components/button";
import { Text } from "../../../components/text";
import { Skeleton } from "../../../components/skeleton";
import type { AlbumType } from "../models/album";

interface AlbumsFilterProps extends React.ComponentProps<"div"> {
  albums: AlbumType[];
  isLoadingAlbums?: boolean;
}

export function AlbumsFilter({
  albums,
  isLoadingAlbums,
  className,
  ...props
}: AlbumsFilterProps) {
  const { filters } = usePhotos();

  return (
    <div
      className={cx("flex items-center gap-3.5 overflow-x-auto", className)}
      {...props}
    >
      <Text variant="heading-small">Álbuns</Text>

      <div className="flex gap-3">
        {!isLoadingAlbums ? (
          <>
            <Button
              variant={filters.albumId === null ? "primary" : "ghost"}
              size="sm"
              onClick={() => filters.setAlbumId(null)}
            >
              Todos
            </Button>
            {albums.map((album) => (
              <Button
                key={album.id}
                variant={filters.albumId === album.id ? "primary" : "ghost"}
                size="sm"
                onClick={() => filters.setAlbumId(album.id)}
              >
                {album.title}
              </Button>
            ))}
          </>
        ) : (
          Array.from({ length: 5 }).map((_, index) => (
            <Skeleton
              key={`album-button-loading-${index}`}
              className="w-28 h-7"
            />
          ))
        )}
      </div>
    </div>
  );
}
