const createObserver = (callback) => {
    const target = document.querySelector("#sentinel");

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            callback();
        }
    });

    oberver.observe(target);
};

export { createObserver };