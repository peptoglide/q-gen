import { useEffect, useRef } from "react";

function normalizeLatex(input) {
    if (typeof input !== "string") return "";

    let s = input;

    // 1️⃣ Normalize line endings
    s = s.replace(/\r\n?/g, "\n");

    // 2️⃣ Remove invisible OCR characters
    s = s.replace(/[\u200B-\u200D\uFEFF]/g, "");

    // 3️⃣ Normalize weird minus signs
    s = s.replace(/[–—−]/g, "-");

    // 4️⃣ Fix broken LaTeX commands like "\ frac"
    s = s.replace(/\\\s+([a-zA-Z])/g, "\\$1");

    // 5️⃣ Normalize superscripts inside math
    s = s.replace(/\$([^$]+)\$/g, (m, math) =>
        `$${math.replace(/\^([a-zA-Z0-9])/g, "^{$1}")}$`
    );

    // 6️⃣ Normalize subscripts inside math
    s = s.replace(/\$([^$]+)\$/g, (m, math) =>
        `$${math.replace(/_([a-zA-Z0-9])/g, "_{$1}")}$`
    );

    // 7️⃣ Fix simple numeric fractions inside math only
    s = s.replace(/\$([^$]+)\$/g, (m, math) =>
        `$${math.replace(/(\d+)\s*\/\s*(\d+)/g, "\\\\frac{$1}{$2}")}$`
    );

    return s.trim();
}


function MathRenderer({ latex }) {
    const ref = useRef(null);

    useEffect(() => {
        if (!window.MathJax || !ref.current) return;

        window.MathJax.typesetClear([ref.current]);
        window.MathJax.typesetPromise([ref.current]);
    }, [latex]);

    return (
        <div ref={ref}>
            {latex}
        </div>
    );
}

export default MathRenderer;
