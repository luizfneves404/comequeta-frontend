import type { PropsWithChildren } from "react";
import "./TitleBar.css";

export function TitleBar({ children }: PropsWithChildren) {
	return <div className="titlebar">{children}</div>;
}
