import type { AlbumType } from "../../albums/models/album";

export type PhotoType = {
  id: string;
  title: string;
  imageId: string;
  albums: AlbumType[];
};
