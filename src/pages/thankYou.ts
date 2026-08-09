import './page';

/**
 * Thank-you page behaviour: the referral share block.
 *
 * The referral code is generated in the browser and put into a `?ref=` link the
 * visitor can share. Nothing is persisted: there is no backend here, so a
 * referral cannot actually be attributed to anyone yet. The UI is wired end to
 * end so the client can see it working, and CONTENT-TODO.md records that real
 * attribution needs an email platform or referral service behind it.
 */

const SITE = window.location.origin;
const STORAGE_KEY = 'axon.ref';

/** Short, unambiguous, and readable over the phone. No 0/O or 1/I. */
function makeCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const values = new Uint32Array(6);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join('');
}

function readOrCreateCode(): string {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const code = makeCode();
    localStorage.setItem(STORAGE_KEY, code);
    return code;
  } catch {
    // Private browsing or blocked storage. A per-visit code still works for
    // sharing, it just will not survive a reload.
    return makeCode();
  }
}

const field = document.querySelector<HTMLInputElement>('[data-referral-link]');
const copyButton = document.querySelector<HTMLButtonElement>('[data-referral-copy]');
const shareButton = document.querySelector<HTMLButtonElement>('[data-referral-share]');

if (field) {
  const link = `${SITE}/?ref=${readOrCreateCode()}`;
  field.value = link;

  copyButton?.addEventListener('click', async () => {
    const original = copyButton.dataset.label ?? copyButton.textContent ?? '';
    copyButton.dataset.label = original;

    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Clipboard blocked or unavailable. Select the text so one keystroke
      // copies it instead of leaving the visitor with a dead button.
      field.select();
      return;
    }

    copyButton.textContent = copyButton.dataset.copied ?? 'Copied';
    window.setTimeout(() => {
      copyButton.textContent = original;
    }, 2000);
  });

  // The share button only exists where the Web Share API does, which is almost
  // entirely phones. On a desktop it stays hidden and Copy does the job.
  if (shareButton) {
    if (typeof navigator.share === 'function') {
      shareButton.hidden = false;
      shareButton.addEventListener('click', () => {
        void navigator
          .share({
            title: 'AXON',
            text: 'One step. Then get on with your day. AXON is a one-step daily face moisturiser in development.',
            url: link,
          })
          .catch(() => {
            /* The visitor dismissed the share sheet. Nothing to do. */
          });
      });
    } else {
      shareButton.remove();
    }
  }
}
