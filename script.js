function showSection(sectionId) {
    const sections = document.querySelectorAll("section");

    sections.forEach(sec => {
        sec.style.display = sec.id === sectionId ? "block" : "none";
    });

    window.scrollTo(0, 0);
}

// By default show home
showSection("home");