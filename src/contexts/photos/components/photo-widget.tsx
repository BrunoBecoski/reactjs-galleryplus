import { Link } from "react-router";

import { Badge } from "../../../components/badge";
import { ImagePreview } from "../../../components/image-preview";
import { Skeleton } from "../../../components/skeleton";
import { Text } from "../../../components/text";
import { buttonTextVariants, buttonVariants } from "../../../components/button";
import type { PhotoType } from "../models/photo";

interface PhotoWidgetProps {
  photo: PhotoType;
  loading?: boolean;
}

export function PhotoWidget({ photo, loading }: PhotoWidgetProps) {
  return (
    <div className="flex flex-col gap-4">
      {!loading ? (
        <ImagePreview
          src={`${import.meta.env.VITE_IMAGES_URL}/${photo.imageId}`}
          title={photo.title}
          imageClassName="size-43.5 rounded-lg"
        />
      ) : (
        <Skeleton className="h-43.5 rounded-lg" />
      )}

      <div className="flex flex-col gap-2">
        {!loading ? (
          <Text variant="paragraph-large" className="truncate">
            {photo.title}
          </Text>
        ) : (
          <Skeleton className="w-full h-6" />
        )}

        <div className="flex justify-between gap-1 min-h-4.5">
          {!loading ? (
            <>
              <div className="flex  gap-1 ">
                {photo.albums.slice(0, 1).map((album) => (
                  <Badge className="truncate" size="xs" key={album.id}>
                    {album.title}
                  </Badge>
                ))}
              </div>
              {photo.albums.length > 1 && (
                <Badge size="xs">+{photo.albums.length - 1}</Badge>
              )}
            </>
          ) : (
            Array.from({ length: 1 }).map((_, index) => (
              <Skeleton
                key={`album-loading-${index}`}
                className="w-full min-h-5"
              />
            ))
          )}
        </div>
      </div>

      {!loading ? (
        <Link
          to={`/fotos/${photo.id}`}
          className={buttonVariants({
            variant: "secondary",
            className: "px-2 py-2",
          })}
        >
          <Text
            className={buttonTextVariants({ variant: "secondary", size: "sm" })}
          >
            Detalhes da imagem
          </Text>
        </Link>
      ) : (
        <Skeleton className="w-full h-10" />
      )}
    </div>
  );
}
