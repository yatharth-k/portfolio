const copyText = async (value: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
};

export function initContact(): () => void {
  const copyButton = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  const copyToast = document.querySelector<HTMLElement>('[data-copy-toast]');
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = form?.querySelector<HTMLElement>('[data-form-status]');
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  let toastTimer = 0;

  const handleCopy = async () => {
    if (!copyButton || !copyToast) return;

    try {
      await copyText(copyButton.dataset.copyEmail ?? '');
      copyToast.textContent = 'Copied';
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        copyToast.textContent = '';
      }, 2200);
    } catch {
      copyToast.textContent = 'Copy failed — select the email instead';
    }
  };

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (!form || !status || !endpoint) return;

    const honeypot = form.querySelector<HTMLInputElement>('[name="company"]');
    if (honeypot?.value) return;
    if (!form.reportValidity()) return;

    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submit) submit.disabled = true;
    status.textContent = 'Sending…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });

      if (!response.ok) throw new Error('Contact form request failed.');
      form.reset();
      status.textContent = 'Thanks — your message is on its way.';
    } catch {
      status.textContent = 'Something went wrong. Please email me directly instead.';
    } finally {
      if (submit) submit.disabled = false;
    }
  };

  copyButton?.addEventListener('click', handleCopy);
  form?.addEventListener('submit', handleSubmit);

  return () => {
    copyButton?.removeEventListener('click', handleCopy);
    form?.removeEventListener('submit', handleSubmit);
    window.clearTimeout(toastTimer);
  };
}
