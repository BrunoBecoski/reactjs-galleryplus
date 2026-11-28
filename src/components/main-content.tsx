import React from "react";
import cx from "classnames";

interface MainContentProps extends React.ComponentProps<"main"> {}

export function MainContent({ className, ...props }: MainContentProps) {
  return <main className={cx("mt-20 pb-20", className)} {...props} />;
}
