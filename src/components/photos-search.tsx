import React from "react";

import { debounce } from "../helpers/utils";
import { InputText } from "./input-text";

import SearchIcon from "../assets/icons/search.svg?react";
import { usePhotos } from "../contexts/photos/hooks/use-photos";

export function PhotosSearch() {
  const [inputValue, setInputValue] = React.useState("");
  const { filters } = usePhotos();

  const debounceSetValue = React.useCallback(
    debounce((value: string) => filters.setQ(value), 200),
    [filters.setQ],
  );

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setInputValue(value);
    debounceSetValue(value);
  }

  return (
    <InputText
      icon={SearchIcon}
      className="flex-1"
      placeholder="Buscar fotos"
      value={inputValue}
      onChange={handleInputChange}
    />
  );
}
