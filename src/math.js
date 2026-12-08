// Bộ hiển thị công thức toán học KaTeX chạy hoàn toàn cục bộ (không gọi CDN hay API ngoài)
import katex from "katex";

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderLatex(expr, displayMode) {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false
    });
  } catch {
    return `<code>${escapeHtml(expr)}</code>`;
  }
}

/**
 * Chuyển chuỗi có chứa $$...$$, $...$, **in đậm** (kể cả bọc quanh công thức toán) và xuống dòng thành HTML an toàn với KaTeX.
 */
export function renderRichText(input) {
  if (!input) return "";
  const text = String(input);

  // Bước 1: Thay các khối toán học $$...$$ và $...$ bằng token tạm an toàn (bảo toàn \ne, \nu... trong LaTeX)
  const mathTokens = [];
  const pattern = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$)/g;
  const tokenized = text.replace(pattern, (tok) => {
    const idx = mathTokens.length;
    if (tok.startsWith("$$") && tok.endsWith("$$")) {
      mathTokens.push(`<div class="math-block">${renderLatex(tok.slice(2, -2), true)}</div>`);
    } else {
      mathTokens.push(renderLatex(tok.slice(1, -1), false));
    }
    return `\u0000MATH${idx}\u0000`;
  });

  // Bước 2: Escape HTML phần văn bản thường, xử lý **in đậm** (kể cả bọc token toán) và xuống dòng (\n hoặc \\n)
  let html = escapeHtml(tokenized)
    .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\\n|\n/g, "<br />");

  // Bước 3: Khôi phục HTML KaTeX
  html = html.replace(/\u0000MATH(\d+)\u0000/g, (_, idx) => mathTokens[Number(idx)]);
  return html;
}
