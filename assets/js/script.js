function DentistryPage() {
    this.init();
}

DentistryPage.prototype = {
    init: function () {
        this.formBtn = document.querySelector('.dentistry_adv-form-button');
        this.backgroundBlurred = document.querySelector('.background_blurred');
        this.closeDenistryFormBtn = document.querySelector('.dentistry_form .dialog-close');

        this.track = document.getElementById('track');
        this.prevBtn = document.getElementById('prev');
        this.nextBtn = document.getElementById('next');
        this.slides = this.track ? Array.from(this.track.children) : [];
        this.index = 0;

        this.setEvents();
    },
    setEvents: function () {
        this.formBtn?.addEventListener('click', this.formButtonClick);
        this.backgroundBlurred?.addEventListener('click', this.backgroundBlurredClick);
        this.closeDenistryFormBtn?.addEventListener('click', this.closeForm);

        this.nextBtn?.addEventListener('click', this.next.bind(this));
        this.prevBtn?.addEventListener('click', this.prev.bind(this));
        window.addEventListener('resize', this.onResize.bind(this));

        this.goTo(0);
    },
    getPerView: function () {
        return window.matchMedia('(max-width: 700px)').matches ? 1 : 2;
    },
    getMaxIndex: function () {
        return Math.max(0, this.slides.length - this.getPerView());
    },
    goTo: function (i) {
        if (!this.track) return;
        this.index = Math.max(0, Math.min(i, this.getMaxIndex()));
        const perView = this.getPerView();
        this.track.style.transform = `translateX(-${this.index * (100 / perView)}%)`;
    },
    next: function () {
        const max = this.getMaxIndex();
        this.goTo(this.index >= max ? 0 : this.index + 1);
    },
    prev: function () {
        const max = this.getMaxIndex();
        this.goTo(this.index <= 0 ? max : this.index - 1);
    },
    onResize: function () {
        this.goTo(this.index);
    },
    formButtonClick: function () {
        let backgroundBlurred = document.querySelector('.background_blurred');
        backgroundBlurred?.classList.remove('d-none');
    },
    backgroundBlurredClick: function (e) {
        let target = e.target;
        let backgroundBlurred = target.closest('.background_blurred');
        if (backgroundBlurred
            && backgroundBlurred.className
            && backgroundBlurred.className.includes('background_blurred')
            && !target.closest('.dentistry_form')
        ) {
            backgroundBlurred.classList.add('d-none');
        }
    },
    closeForm: function () {
        let backgroundBlurred = document.querySelector('.background_blurred');
        backgroundBlurred?.classList.add('d-none');
    }
}

new DentistryPage();