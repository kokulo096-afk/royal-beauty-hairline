

document.addEventListener("DOMContentLoaded", function () {
    // 1. Highlight the current navigation link
    const navLinks = document.querySelectorAll("nav a");
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";
 
    navLinks.forEach(function (link) {
        const linkPage = new URL(link.href).pathname.split("/").pop();
 
        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
 
    // 2. Appointment form validation and feedback
    const appointmentForm = document.querySelector(".appointment-form");
 
    if (appointmentForm) {
        const dateInput =
            appointmentForm.querySelector('input[type="date"]');
 
        // Prevent selecting a date in the past.
        if (dateInput) {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            const day = String(today.getDate()).padStart(2, "0");
            dateInput.min = `${year}-${month}-${day}`;
        }
 
        const statusMessage = document.createElement("p");
        statusMessage.id = "appointment-status";
        statusMessage.setAttribute("role", "status");
        statusMessage.setAttribute("aria-live", "polite");
        appointmentForm.appendChild(statusMessage);
 
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();
 
            if (!appointmentForm.checkValidity()) {
                appointmentForm.reportValidity();
                return;
            }
 
            statusMessage.textContent =
                "Your form is complete. Online booking is not connected yet.";
            statusMessage.style.color = "#e6b84c";
            statusMessage.style.marginTop = "15px";
            statusMessage.style.textAlign = "center";
        });
    }
 
    // 3. Clickable gallery image preview
    const galleryImages = document.querySelectorAll(".gallery-item img");
 
    if (galleryImages.length > 0) {
        const preview = document.createElement("div");
 
        preview.style.cssText = `
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.92);
            z-index: 9999;
            align-items: center;
            justify-content: center;
            padding: 20px;
        `;
 
        preview.innerHTML = `
            <div style="
                position: relative;
                max-width: 900px;
                width: 100%;
                text-align: center;
            ">
                <button type="button" id="close-preview"
                    aria-label="Close image preview"
                    style="
                        position: absolute;
                        top: -15px;
                        right: -10px;
                        padding: 10px 15px;
                        background: #e6b84c;
                        color: #111;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                        font-size: 18px;
                    ">Close</button>
 
                <img id="preview-image" alt=""
                    style="
                        max-width: 100%;
                        max-height: 80vh;
                        object-fit: contain;
                        border-radius: 8px;
                    ">
 
                <p id="preview-caption" style="color: #e6b84c;"></p>
            </div>
        `;
 
        document.body.appendChild(preview);
 
        const previewImage = preview.querySelector("#preview-image");
        const previewCaption = preview.querySelector("#preview-caption");
        const closeButton = preview.querySelector("#close-preview");
 
        function closePreview() {
            preview.style.display = "none";
        }
 
        galleryImages.forEach(function (img) {
            img.style.cursor = "pointer";
 
            img.addEventListener("click", function () {
                previewImage.src = img.src;
                previewImage.alt = img.alt;
                previewCaption.textContent = img.alt;
                preview.style.display = "flex";
                closeButton.focus();
            });
        });
 
        closeButton.addEventListener("click", closePreview);
 
        preview.addEventListener("click", function (event) {
            if (event.target === preview) {
                closePreview();
            }
        });
 
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && preview.style.display === "flex") {
                closePreview();
            }
        });
    }
 
    // 4. Confirm JavaScript loaded
    console.log("Royal Beauty Hairline JavaScript is working!");
});
