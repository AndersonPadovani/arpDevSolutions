export default function GoTop() {
    const btnGoTop = document.getElementById("btnGoTop");
    if (!btnGoTop)
        return;
    const handleScroll = () => {
        // Show button after 400px scroll
        if (window.scrollY > 400) {
            btnGoTop.classList.remove("hidden");
            btnGoTop.classList.add("flex");
        }
        else {
            btnGoTop.classList.add("hidden");
            btnGoTop.classList.remove("flex");
        }
    };
    btnGoTop.addEventListener("click", (e) => {
        e.preventDefault();
        // Absolute top of the document
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    });
    window.addEventListener("scroll", handleScroll);
    // Initial check in case the page is already scrolled on load
    handleScroll();
}
//# sourceMappingURL=btnGoTop.js.map