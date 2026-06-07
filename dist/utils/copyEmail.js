const CopyEmail = () => {
    const labelCopy = document.querySelector(".labelCopy");
    const copyButton = document.getElementById("btCopy");
    const textEmail = document.getElementById("emailText");
    copyButton?.addEventListener("click", (event) => {
        event.preventDefault();
        // Add success state to text
        textEmail?.classList.add("text-green-600", "dark:text-green-400");
        // Show label
        if (labelCopy) {
            labelCopy.classList.remove("hidden");
            labelCopy.classList.add("flex");
        }
        navigator.clipboard.writeText(textEmail?.innerText || "");
        setTimeout(() => {
            // Revert state
            if (labelCopy) {
                labelCopy.classList.add("hidden");
                labelCopy.classList.remove("flex");
            }
            textEmail?.classList.remove("text-green-600", "dark:text-green-400");
        }, 2000);
    });
};
export default CopyEmail;
//# sourceMappingURL=copyEmail.js.map