import { Text } from "../../../components/text";
import { PhotoWidget } from "./photo-widget";
import { Skeleton } from "../../../components/skeleton";
import type { PhotoType } from "../models/photo";

interface PhotosListProps {
  photos: PhotoType[];
  isLoadingPhotos?: boolean;
}

export function PhotosList({ photos, isLoadingPhotos }: PhotosListProps) {
  return (
    <div className="space-y-6">
      <Text
        as="div"
        variant="paragraph-large"
        className="flex items-center justify-end gap-1 text-accent-span"
      >
        Total:{" "}
        {!isLoadingPhotos ? (
          <div>{photos.length}</div>
        ) : (
          <Skeleton className="size-6" />
        )}
      </Text>
      {!isLoadingPhotos && photos.length > 0 && (
        <div className="grid grid-cols-5 gap-9">
          {photos.map((photo) => (
            <PhotoWidget key={photo.id} photo={photo} />
          ))}
        </div>
      )}

      {isLoadingPhotos && (
        <div className="grid grid-cols-5 gap-9">
          {Array.from({ length: 10 }).map((_, index) => (
            <PhotoWidget
              key={`photo-loading-${index}`}
              photo={{} as PhotoType}
              loading={isLoadingPhotos}
            />
          ))}
        </div>
      )}
      {!isLoadingPhotos && photos.length === 0 && (
        <div className="flex justify-center items-center h-full">
          <Text variant="paragraph-large">Nenhuma foto encontrada</Text>
        </div>
      )}
    </div>
  );
}
