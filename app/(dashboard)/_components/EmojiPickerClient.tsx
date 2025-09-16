// components/EmojiPickerClient.tsx
"use client";

import { useEffect, useRef } from "react";
import { Picker, init } from "emoji-mart";
import data from "@emoji-mart/data";

type Props = {
    onSelect: (emoji: string) => void;
    theme?: "light" | "dark" | "auto";
};

export default function EmojiPickerClient({ onSelect, theme = "auto" }: Props) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        init({ data });
    }, []);

    useEffect(() => {
        const node = mountRef.current;
        if (!node) return;

        node.innerHTML = "";
        const picker = new Picker({
            data,
            theme,
            previewPosition: "none",
            navPosition: "top",
            searchPosition: "sticky",
            onEmojiSelect: (emoji: any) => onSelect(emoji.native),
        });

        node.appendChild(picker as unknown as Node);
        return () => { node.innerHTML = ""; };
    }, [onSelect, theme]);

    return <div ref={mountRef} />;
}
