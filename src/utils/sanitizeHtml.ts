import DOMPurify from "dompurify";

const purifier = DOMPurify(window);

// 새 탭 링크가 원래 창을 조작하지 못하게 한다.
purifier.addHook("afterSanitizeAttributes", (node) => {
  if (node.hasAttribute("target")) {
    node.setAttribute("rel", "noopener noreferrer");
  }
});

/**
 * 사용자가 작성한 HTML을 dangerouslySetInnerHTML에 넣기 전에 반드시 거치는 함수.
 * 에디터(Quill)가 만드는 서식·이미지·링크는 유지하고 스크립트, 이벤트 속성, 폼, SVG는 제거한다.
 */
export function sanitizeHtml(html: string | null | undefined): string {
  return purifier.sanitize(html ?? "", {
    USE_PROFILES: { html: true },
    ADD_ATTR: ["target"],
    FORBID_TAGS: ["style", "form", "input", "button", "textarea", "select"],
  });
}
