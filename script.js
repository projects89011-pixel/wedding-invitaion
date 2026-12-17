const target = new Date('2027-02-14T06:00:00+05:30');

function tick() {
    let s = Math.max(
        0,
        Math.floor((target - Date.now()) / 1000)
    );

    let el = document.querySelector('.count');

    if (el) {
        el.innerHTML = [
            ['Days', Math.floor(s / 86400)],
            ['Hours', Math.floor(s / 3600) % 24],
            ['Minutes', Math.floor(s / 60) % 60],
            ['Seconds', s % 60]
        ]
            .map(([k, v]) => `<span><b>${v}</b>${k}</span>`)
            .join('');
    }
}

tick();

setInterval(tick, 1000);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
        let p = document.createElement('div');

        p.className = 'petal';
        p.textContent = '✿';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = '7s';

        document.body.append(p);

        setTimeout(() => p.remove(), 7000);
    }, 900);
}

let audio;

document.querySelector('#music')?.addEventListener('click', async e => {
    if (!audio) {
        audio = new Audio('music.wav');
        audio.loop = true;
    }

    if (audio.paused) {
        await audio.play();
        e.target.textContent = '❚❚ Pause music';
    } else {
        audio.pause();
        e.target.textContent = '♫ Play music';
    }
});

const envelope = document.querySelector('#open-invite');

if (envelope) {
    let opening = false;

    function openInvitation(e) {
        e.preventDefault();

        if (opening) return;

        opening = true;

        envelope.classList.add('opening');

        setTimeout(
            () => location.href = envelope.href,
            matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 0
                : 1250
        );
    }

    envelope.addEventListener('click', openInvitation);

    document.querySelector('.open-button')
        .addEventListener('click', openInvitation);
}