document.addEventListener("DOMContentLoaded", function () {
    console.log("Website Loaded");

    // Add hover animation to sections
    const sections = document.querySelectorAll(".resume-section, .info-box, .profile-box");

    sections.forEach(sec => {
        sec.addEventListener("mouseover", () => {
            sec.style.transform = "scale(1.02)";
            sec.style.transition = "0.3s";
        });

        sec.addEventListener("mouseout", () => {
            sec.style.transform = "scale(1)";
        });
    });
});
