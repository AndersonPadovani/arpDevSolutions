import initTheme, { ThemeManager } from "./utils/theme.js";
import initParallax from "./utils/parallax.js";
import GoTop from "./utils/btnGoTop.js";
import CopyEmail from "./utils/copyEmail.js";
import IconTechSelect from "./utils/iconTechSelect.js";
import GetReposGit from "./utils/repoGit.js";
import SkilsItems from "./utils/skils.js";
window.onload = () => {
    initTheme();
    initParallax();
    IconTechSelect(); //function Icons and text tec alternable
    GetReposGit(); //function populate card whit repos git
    CopyEmail(); //function buttom copy emial
    SkilsItems(); //function add skills levels
    GoTop(); //function to add event buton GoTop
    // Wire up theme toggle
    const themeToggle = document.getElementById("themeToggle");
    themeToggle?.addEventListener("click", () => ThemeManager.toggle());
};
//# sourceMappingURL=index.js.map