(function () {
  var btn = document.getElementById('burger-toggle');
  var drawer = document.getElementById('mobile-drawer');
  if (btn && drawer) {
    btn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var contactBtn = document.getElementById('contact-modal-btn');
  if (!contactBtn) return;

  var modalBackdrop = null;

  function copyText(text, triggerBtn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        var orig = triggerBtn.textContent;
        triggerBtn.textContent = '已复制';
        setTimeout(function () {
          triggerBtn.textContent = orig;
        }, 1600);
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        var orig = triggerBtn.textContent;
        triggerBtn.textContent = '已复制';
        setTimeout(function () {
          triggerBtn.textContent = orig;
        }, 1600);
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function ensureModal() {
    if (modalBackdrop) return modalBackdrop;
    modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'contact-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'contact-modal-title');

    modalBackdrop.innerHTML =
      '<div class="contact-modal">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<span class="pill" style="margin-bottom:0.35rem;">官方联络通道</span>' +
            '<h2 id="contact-modal-title">联络我们 · 商务与技术支持</h2>' +
          '</div>' +
          '<button type="button" class="contact-close-btn" id="contact-close-btn" aria-label="关闭弹窗">✕</button>' +
        '</div>' +
        '<p class="contact-modal-desc">如需节点评测申请、商务合作洽谈、内容勘误反馈或技术交流，欢迎通过以下官方渠道联系我们，通常将于 24 小时内回复。</p>' +
        '<div class="contact-channel-list">' +
          '<div class="contact-channel">' +
            '<div class="contact-channel-info">' +
              '<strong>Gmail 官方邮箱</strong>' +
              '<span>xintangtang888@gmail.com</span>' +
            '</div>' +
            '<div class="contact-channel-actions">' +
              '<a href="mailto:xintangtang888@gmail.com" class="contact-action-btn btn-gmail">发送 Gmail</a>' +
              '<button type="button" class="contact-action-btn btn-copy-sub" data-copy="xintangtang888@gmail.com">复制邮箱</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel">' +
            '<div class="contact-channel-info">' +
              '<strong>Telegram (Tlg) 即时联络</strong>' +
              '<span>@xintangtang</span>' +
            '</div>' +
            '<div class="contact-channel-actions">' +
              '<a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer" class="contact-action-btn btn-tlg">打开 Telegram</a>' +
              '<button type="button" class="contact-action-btn btn-copy-sub" data-copy="@xintangtang">复制账号</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="contact-modal-foot">' +
          '<span>jichangce27.blog · 机场节点知识库</span>' +
          '<span>支持直接点击或复制</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modalBackdrop);

    var closeBtn = modalBackdrop.querySelector('#contact-close-btn');
    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeModal();
      }
    });
    modalBackdrop.querySelectorAll('[data-copy]').forEach(function (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(copyBtn.getAttribute('data-copy'), copyBtn);
      });
    });

    return modalBackdrop;
  }

  function openModal() {
    var modal = ensureModal();
    modal.classList.add('is-open');
    contactBtn.setAttribute('aria-expanded', 'true');
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    contactBtn.setAttribute('aria-expanded', 'false');
  }

  contactBtn.addEventListener('click', openModal);
})();
