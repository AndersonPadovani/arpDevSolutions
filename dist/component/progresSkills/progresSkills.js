const ProgressSkill = ({ progress, title }) => {
    const skills = document.getElementById("skills");
    if (!skills)
        return;
    // Fixed width card for balanced flex-wrap distribution
    const card = document.createElement("div");
    card.className = "group relative p-4 w-full sm:w-[180px] rounded-xl border border-border bg-card/40 backdrop-blur-sm shadow-sm hover:shadow-lg hover:shadow-primary-500/5 hover:border-primary-500/40 transition-all duration-300 flex flex-col items-center text-center gap-3 overflow-hidden";
    // Background decorative glow (smaller)
    const glow = document.createElement("div");
    glow.className = "absolute -top-12 -right-12 w-24 h-24 bg-primary-500/5 blur-2xl group-hover:bg-primary-500/10 transition-colors duration-300";
    card.appendChild(glow);
    // Icon container (smaller)
    const iconWrapper = document.createElement("div");
    iconWrapper.className = "relative w-12 h-12 flex items-center justify-center rounded-xl bg-muted/30 group-hover:bg-primary-500/10 transition-colors duration-300 group-hover:-translate-y-1";
    const icon = document.createElement("img");
    icon.src = `./src/img/skils/${title}.svg`;
    icon.alt = `Icone de ${title}`;
    icon.className = "w-7 h-7 object-contain grayscale group-hover:grayscale-0 transition-all duration-300";
    // Fallback if icon doesn't exist
    icon.onerror = () => {
        icon.src = `./src/img/icons/HACK.svg`; // Use a generic dev icon as fallback
        icon.classList.add("opacity-50");
    };
    iconWrapper.appendChild(icon);
    // Text Info (compact)
    const textWrapper = document.createElement("div");
    textWrapper.className = "space-y-0.5";
    const name = document.createElement("h4");
    name.className = "font-display font-bold text-base tracking-tight group-hover:text-primary-600 transition-colors";
    name.innerText = title;
    const level = document.createElement("p");
    level.className = "text-[10px] font-bold text-muted-foreground/70 uppercase tracking-widest";
    // Dynamic label based on progress
    if (progress >= 90)
        level.innerText = "Especialista";
    else if (progress >= 75)
        level.innerText = "Avançado";
    else if (progress >= 50)
        level.innerText = "Intermediário";
    else
        level.innerText = "Em aprendizado";
    textWrapper.appendChild(name);
    textWrapper.appendChild(level);
    // Modern Progress Circle/Bar container
    const progressContainer = document.createElement("div");
    progressContainer.className = "w-full space-y-2 mt-2";
    const barWrapper = document.createElement("div");
    barWrapper.className = "h-1.5 w-full bg-muted rounded-full overflow-hidden";
    const bar = document.createElement("div");
    bar.className = "h-full bg-primary-600 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]";
    bar.style.width = "0%";
    const percentage = document.createElement("span");
    percentage.className = "block text-right text-[10px] font-black text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300";
    percentage.innerText = `${progress}%`;
    setTimeout(() => {
        bar.style.width = `${progress}%`;
    }, 100);
    barWrapper.appendChild(bar);
    progressContainer.appendChild(barWrapper);
    progressContainer.appendChild(percentage);
    card.appendChild(iconWrapper);
    card.appendChild(textWrapper);
    card.appendChild(progressContainer);
    skills.appendChild(card);
};
export default ProgressSkill;
//# sourceMappingURL=progresSkills.js.map