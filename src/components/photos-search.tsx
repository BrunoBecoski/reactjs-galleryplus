import React from "react";

import { debounce } from "../helpers/utils";
import { InputText } from "./input-text";

import SearchIcon from "../assets/icons/search.svg?react";

interface PhotosSearchProps extends React.ComponentProps<"input"> {}

export function PhotosSearch({ ...props }: PhotosSearchProps) {
  const [inputValue, setInputValue] = React.useState("");

  const debounceSetValue = React.useCallback(
    debounce((value: string) => console.log("Valor com debounce:", value), 200),
    [],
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
