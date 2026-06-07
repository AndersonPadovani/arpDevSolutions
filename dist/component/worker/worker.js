const WorkerInfo = ({ srcImgWorke, srcWorkerTech, titleWorke, infoWorker, repoUrl, }) => {
    const container = document.getElementById("worksContainer");
    if (!container)
        return;
    const card = document.createElement("div");
    card.className = "group relative flex flex-col overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl hover:shadow-primary-500/20 transition-all duration-500 hover:-translate-y-2";
    // Image wrapper with fixed aspect ratio
    const imgWrapper = document.createElement("div");
    imgWrapper.className = "relative w-full aspect-video overflow-hidden bg-muted";
    const img = document.createElement("img");
    img.src = `./src/img/thumbs/${srcImgWorke}.png`;
    img.alt = `Thumbnail do projeto ${titleWorke}`;
    // Standardizing image behavior: cover the area, centered, no distortion
    img.className = "absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110";
    img.loading = "lazy";
    // Decorative overlay
    const overlay = document.createElement("div");
    overlay.className = "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500";
    imgWrapper.appendChild(img);
    imgWrapper.appendChild(overlay);
    // Content
    const content = document.createElement("div");
    content.className = "p-6 flex flex-col flex-1";
    const header = document.createElement("div");
    header.className = "flex justify-between items-start mb-4";
    const title = document.createElement("h3");
    title.className = "text-xl font-display font-bold group-hover:text-primary-600 transition-colors tracking-tight";
    title.innerText = titleWorke;
    header.appendChild(title);
    const description = document.createElement("p");
    description.className = "text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6 flex-1";
    description.innerText = infoWorker || "Exploração detalhada de arquitetura e implementação full-stack.";
    // Bottom info
    const bottom = document.createElement("div");
    bottom.className = "flex items-center justify-between pt-4 border-t border-border/50";
    const tecs = document.createElement("div");
    tecs.className = "flex -space-x-2 overflow-hidden";
    if (srcWorkerTech) {
        // Filter out empty or broken tech strings and limit to 6
        const validTechs = srcWorkerTech.filter(t => t && t !== "").slice(0, 6);
        validTechs.map((src) => {
            const techWrapper = document.createElement("div");
            techWrapper.className = "relative h-8 w-8 rounded-full ring-2 ring-card bg-muted p-1.5 flex items-center justify-center transition-transform hover:z-10 hover:-translate-y-1";
            const techIcon = document.createElement("img");
            techIcon.className = "h-full w-full object-contain";
            techIcon.src = `./src/img/icons/${src}.svg`;
            techIcon.alt = src;
            techIcon.title = src;
            techWrapper.appendChild(techIcon);
            tecs.appendChild(techWrapper);
        });
    }
    const link = document.createElement("a");
    link.href = repoUrl;
    link.target = "_blank";
    link.className = "inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-all shadow-md shadow-primary-500/20";
    link.setAttribute("aria-label", `Ver repositório do projeto ${titleWorke}`);
    link.innerHTML = `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
    </svg>
  `;
    content.appendChild(header);
    content.appendChild(description);
    bottom.appendChild(tecs);
    bottom.appendChild(link);
    content.appendChild(bottom);
    card.appendChild(imgWrapper);
    card.appendChild(content);
    container.appendChild(card);
};
export default WorkerInfo;
//# sourceMappingURL=worker.js.map