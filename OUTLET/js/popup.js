
/* ==========================================
   FAHRENHEIT CUSTOM POPUP SYSTEM
========================================== */

(function () {

    function createPopup() {

        if (document.getElementById("fhPopupOverlay")) return;

        const overlay = document.createElement("div");

        overlay.id = "fhPopupOverlay";
        overlay.className = "fh-popup-overlay";

        overlay.innerHTML = `
            <div class="fh-popup-box" role="dialog"
                 aria-modal="true">

                <button class="fh-popup-close"
                        id="fhPopupClose"
                        aria-label="Close">
                    &times;
                </button>

                <div class="fh-popup-icon" id="fhPopupIcon">
                    ✓
                </div>

                <h2 id="fhPopupTitle">Successful!</h2>

                <p id="fhPopupMessage"></p>

                <button class="fh-popup-button" id="fhPopupOk">
                    Continue
                </button>

            </div>
        `;

        document.body.appendChild(overlay);

        document.getElementById("fhPopupClose")
            .addEventListener("click", closePopup);

        document.getElementById("fhPopupOk")
            .addEventListener("click", closePopup);

        overlay.addEventListener("click", function (event) {

            if (event.target === overlay) {
                closePopup();
            }

        });
    }


    function closePopup() {

        const overlay = document.getElementById("fhPopupOverlay");

        if (overlay) {
            overlay.classList.remove("fh-popup-visible");
        }
    }


    // PUBLIC POPUP FUNCTION

    window.showPopup = function (
        message,
        type = "success",
        title = ""
    ) {

        createPopup();

        const overlay = document.getElementById("fhPopupOverlay");

        const popupBox = overlay.querySelector(".fh-popup-box");

        const icons = {
            success: "✓",
            error: "!",
            warning: "⚠",
            info: "i"
        };

        const titles = {
            success: "Successful!",
            error: "Something went wrong",
            warning: "Attention Required",
            info: "Information"
        };

        document.getElementById("fhPopupIcon").textContent =
            icons[type] || icons.info;

        document.getElementById("fhPopupTitle").textContent =
            title || titles[type] || titles.info;

        document.getElementById("fhPopupMessage").textContent = message;

        popupBox.className = "fh-popup-box fh-" + type;

        overlay.classList.add("fh-popup-visible");
    };


    // CLOSE USING ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closePopup();
        }

    });

})();
