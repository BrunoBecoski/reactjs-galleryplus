import React from "react";
import { useNavigate } from "react-router";
import cx from "classnames";

import { Skeleton } from "../../../components/skeleton";
import { ButtonIcon } from "../../../components/button-icon";
import { Button } from "../../../components/button";

import ArrowLeft from "../../../assets/icons/chevron-left.svg?react";
import ArrowRight from "../../../assets/icons/chevron-right.svg?react";

interface PhotosNavigatorProps extends React.ComponentProps<"div"> {
  previousPhotoId?: string;
  nextPhotoId?: string;
  loading?: boolean;
}

export function PhotosNavigator({
  previousPhotoId,
  nextPhotoId,
  loading,
  className,
  ...props
}: PhotosNavigatorProps) {
  const navigate = useNavigate();

  return (
    <div className={cx("flex gap-2", className)} {...props}>
      {!loading ? (
        <>
          <ButtonIcon
            icon={ArrowLeft}
            variant="secondary"
            disabled={!previousPhotoId}
            onClick={() => navigate(`/fotos/${previousPhotoId}`)}
          />

          <Button
            variant="secondary"
            icon={ArrowRight}
            disabled={!nextPhotoId}
            onClick={() => navigate(`/fotos/${nextPhotoId}`)}
          >
            Próxima imagem
          </Button>
        </>
      ) : (
        <>
          <Skeleton className="size-10" />
          <Skeleton className="w-44 h-10" />
        </>
      )}
    </div>
  );
}
