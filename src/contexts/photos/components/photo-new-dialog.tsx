import React from "react";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/button";
import { InputText } from "../../../components/input-text";
import { Alert } from "../../../components/alert";
import { InputSingleFile } from "../../../components/input-single-file";
import { ImagePreview } from "../../../components/image-preview";
import { Text } from "../../../components/text";
import { Skeleton } from "../../../components/skeleton";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "../../../components/dialog";

interface PhotoNewDialogProps {
  trigger: React.ReactNode;
}

export function PhotoNewDialog({ trigger }: PhotoNewDialogProps) {
  const from = useForm();

  const isLoadingAlbum = false;

  const albums = [
    { id: "a", title: "Viagem" },
    { id: "b", title: "Fotografia" },
    { id: "c", title: "Cidade" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>Adicionar foto</DialogHeader>
        <DialogBody className="flex flex-col gap-5">
          <InputText placeholder="Adicione um título" maxLength={255} />

          <Alert>
            Tamanho máximo: 50MB.
            <br />
            Você pode selecionar arquivos em PNG, JPG ou JPEG
          </Alert>

          <InputSingleFile
            form={from}
            allowedExtensions={["png", "jpg", "jpeg"]}
            maxFileSizeInMB={50}
            replaceBy={<ImagePreview className="w-full h-56" />}
          />

          <div>
            <Text variant="label-small">Selecionar álbuns</Text>

            <div className="flex flex-wrap gap-3 mt-3">
              {!isLoadingAlbum &&
                albums.length > 0 &&
                albums?.map((album) => (
                  <Button
                    key={album.id}
                    variant="ghost"
                    size="sm"
                    className="truncate"
                  >
                    {album.title}
                  </Button>
                ))}

              {isLoadingAlbum &&
                Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton
                    key={`album-loading-${index}`}
                    className="w-20 h-7"
                  />
                ))}
            </div>
          </div>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <Button>Adicionar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
