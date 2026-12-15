"use strict";

(function () {
  const placeholder = document.querySelector(".lab-message-trigger");
  if (!placeholder) return;

  const isChinese = /^zh(?:-|$)/i.test(document.documentElement.lang);
  const copy = isChinese ? {
    title: "给实验室留言",
    contactLabel: "联系我们：",
    contactLink: "请留言",
    close: "关闭",
    source: "中文主页",
    name: "您的姓名",
    optional: "（选填）",
    email: "您的邮箱",
    reply: "（用于回复）",
    message: "留言",
    limit: "（最多 500 字符）",
    remaining: count => "还可输入 " + count + " 个字符",
    notice: "您的留言和回复邮箱会发送给实验室。",
    confidentiality: "请勿通过此表单发送涉密信息、未公开的数据或敏感个人信息。",
    send: "发送",
    sending: "发送中…",
    invalidMessage: "请输入留言内容，不能只有空格或标点。",
    tooLong: "留言不能超过 500 字符。",
    rejected: "留言未能提交，已保留您填写的内容。",
    disconnected: "无法确认留言是否发出，已保留您填写的内容。",
    success: "留言已发送，感谢您联系实验室。"
  } : {
    title: "Information",
    contactLabel: "Contact Us:",
    contactLink: "Leave a message",
    close: "Close",
    source: "English homepage",
    name: "Your name",
    optional: "(optional)",
    email: "Your email",
    reply: "(for replies)",
    message: "Message",
    limit: "(up to 500 characters)",
    remaining: count => count + (count === 1 ? " character remaining" : " characters remaining"),
    notice: "Your message and reply address will be sent to the lab.",
    confidentiality: "Please do not submit confidential information, unpublished data, or sensitive personal information through this form.",
    send: "Send",
    sending: "Sending…",
    invalidMessage: "Please enter a message that contains more than whitespace or punctuation.",
    tooLong: "Please keep your message to 500 characters or fewer.",
    rejected: "The form service did not confirm your message. Your text has been kept.",
    disconnected: "Could not confirm that your message was sent. Your text has been kept.",
    success: "Message sent. Thank you for contacting the lab."
  };

  document.body.insertAdjacentHTML("beforeend", `
    <dialog id="lab-message" class="lab-message-dialog" aria-labelledby="lab-message-heading">
      <div class="lab-message-dialog-header">
        <h2 id="lab-message-heading">${copy.title}</h2>
        <button id="lab-message-close" class="lab-message-close" type="button" autofocus>${copy.close}</button>
      </div>

      <form id="lab-message-form" class="lab-message-form"
            action="https://formspree.io/f/moewwkaz" method="post" autocomplete="off">
        <input type="hidden" name="source" value="${copy.source}">
        <div class="lab-message-fields">
          <label for="lab-message-name">
            <span>${copy.name} <small>${copy.optional}</small></span>
            <input id="lab-message-name" name="name" type="text" autocomplete="off" maxlength="100">
          </label>
          <label for="lab-message-email">
            <span>${copy.email} <small>${copy.reply}</small></span>
            <input id="lab-message-email" name="email" type="email" autocomplete="off" maxlength="254" required>
          </label>
        </div>
        <label for="lab-message-body">
          <span>${copy.message} <small>${copy.limit}</small></span>
          <textarea id="lab-message-body" name="message" rows="5" maxlength="500"
                  aria-describedby="lab-message-remaining" required></textarea>
        <small id="lab-message-remaining" style="justify-self: end; font-variant-numeric: tabular-nums;"></small>
        </label>
        <p class="lab-message-note">${copy.notice}<br><span class="lab-message-confidentiality">${copy.confidentiality}</span></p>
        <button type="submit">${copy.send}</button>
        <p class="lab-message-status" id="lab-message-status" role="status" aria-atomic="true"></p>
      </form>
    </dialog>
  `);
  const dialog = document.getElementById("lab-message");
  const dragHandle = dialog.querySelector(".lab-message-dialog-header");
  const close = document.getElementById("lab-message-close");
  const form = document.getElementById("lab-message-form");
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("lab-message-status");
  const message = document.getElementById("lab-message-body");
  const remaining = document.getElementById("lab-message-remaining");

  function updateRemaining() {
    const count = Math.max(0, message.maxLength - message.value.length);
    remaining.textContent = copy.remaining(count);
  }

  message.addEventListener("input", updateRemaining);
  updateRemaining();

  let offsetX = 0;
  let offsetY = 0;
  let drag = null;

  function keepInViewport(x, y) {
    const rect = dialog.getBoundingClientRect();
    const baseLeft = rect.left - offsetX;
    const baseTop = rect.top - offsetY;
    const edge = 8;
    const minX = edge - baseLeft;
    const minY = edge - baseTop;
    const maxX = window.innerWidth - edge - baseLeft - rect.width;
    const maxY = window.innerHeight - edge - baseTop - rect.height;
    offsetX = Math.max(minX, Math.min(x, maxX));
    offsetY = Math.max(minY, Math.min(y, maxY));
    dialog.style.transform = "translate(" + offsetX + "px, " + offsetY + "px)";
  }

  const contact = document.createElement("span");
  const label = document.createElement("strong");
  label.textContent = copy.contactLabel;
  const trigger = document.createElement("a");
  trigger.href = "#lab-message";
  trigger.textContent = copy.contactLink;
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", "lab-message");
  contact.append(label, " ", trigger);
  placeholder.replaceWith(contact);

  trigger.addEventListener("click", event => {
    event.preventDefault();
    if (dialog.open) return;
    dialog.showModal();
    keepInViewport(offsetX, offsetY);
  });
  close.addEventListener("click", () => dialog.close());

  dragHandle.addEventListener("pointerdown", event => {
    if (drag || event.button !== 0 || event.target.closest("button")) return;
    drag = {
      id: event.pointerId,
      grabX: event.clientX - offsetX,
      grabY: event.clientY - offsetY
    };
    dragHandle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  dragHandle.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    keepInViewport(event.clientX - drag.grabX, event.clientY - drag.grabY);
  });

  function endDrag(event) {
    if (drag?.id === event.pointerId) drag = null;
  }

  dragHandle.addEventListener("pointerup", endDrag);
  dragHandle.addEventListener("pointercancel", endDrag);
  dragHandle.addEventListener("lostpointercapture", endDrag);
  dialog.addEventListener("close", () => { drag = null; });
  window.addEventListener("resize", () => {
    if (dialog.open) keepInViewport(offsetX, offsetY);
  });

  function setStatus(text, state) {
    status.dataset.state = state;
    status.textContent = text;
    if (dialog.open) keepInViewport(offsetX, offsetY);
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (button.disabled) return;

    if (!/[^\s\p{P}\p{Cf}]/u.test(message.value)) {
      setStatus(copy.invalidMessage, "error");
      message.focus();
      return;
    }

    if (message.value.length > message.maxLength) {
      setStatus(copy.tooLong, "error");
      message.focus();
      return;
    }

    const fields = new FormData(form);
    button.disabled = true;
    button.textContent = copy.sending;
    setStatus("", "");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        const errors = Array.isArray(result?.errors) ? result.errors : [];
        const detail = errors.find(error => typeof error.message === "string")?.message;
        setStatus(isChinese ? copy.rejected : detail || copy.rejected, "error");
        return;
      }

      form.reset();
      updateRemaining();
      setStatus(copy.success, "success");
    } catch {
      setStatus(copy.disconnected, "error");
    } finally {
      button.disabled = false;
      button.textContent = copy.send;
    }
  });
})();
