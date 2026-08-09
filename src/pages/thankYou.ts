import './page';

/**
 * Thank-you page behaviour: the share block.
 *
 * Copy and share, and nothing else. An earlier version generated a per-visitor
 * referral code, stored it in localStorage and hung it off the link as `?ref=`.
 * It was removed: there is no backend, so nothing could ever be attributed to
 * that code, and a link that looks like a tracked referral link while tracking
 * nothing is a claim the site cannot support. It also meant the privacy policy
 * had to describe browser storage that bought the visitor nothing.
 *
 * If real attribution is wanted, it needs an email platform or referral service
 * behind the form first. Recorded in CONTENT-TODO.md.
 */

const field = document.querySelector<HTMLInputElement>('[data-referral-link]');
const copyButton = document.querySelector<HTMLButtonElement>('[data-referral-copy]');
const shareButton = document.querySelector<HTMLButtonElement>('[data-referral-share]');

if (field) {
  const link = `${window.location.origin}/`;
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
    }
    // No Web Share API: the button is left in the DOM but stays hidden by its
    // own `hidden` attribute, so nothing is removed from under the layout.
  }
}
