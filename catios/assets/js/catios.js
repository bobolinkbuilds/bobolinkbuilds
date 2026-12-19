(() => {
	const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.navigation');
	if (toggle && nav) {
		toggle.addEventListener('click', () => {
			const open = toggle.getAttribute('aria-expanded') === 'true';
			toggle.setAttribute('aria-expanded', String(!open));
			nav.classList.toggle('open', !open);
		});
		nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
			toggle.setAttribute('aria-expanded', 'false');
			nav.classList.remove('open');
		}));
	}
	const dialog = document.querySelector('#photo-dialog');
	if (!dialog || !dialog.showModal) return;
	let opener;
	document.querySelectorAll('a[data-photo]').forEach(a => a.addEventListener('click', e => {
		if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
		e.preventDefault();
		opener = a;
		const img = a.querySelector('img');
		dialog.querySelector('img').src = a.href;
		dialog.querySelector('img').alt = img.alt;
		dialog.querySelector('.dialog-caption').textContent = img.alt;
		dialog.showModal();
		dialog.querySelector('button').focus();
	}));
	dialog.querySelector('button').addEventListener('click', () => dialog.close());
	dialog.addEventListener('click', e => {
		if (e.target === dialog) dialog.close();
	});
	dialog.addEventListener('close', () => {
		dialog.querySelector('img').removeAttribute('src');
		opener?.focus();
	});
})();
