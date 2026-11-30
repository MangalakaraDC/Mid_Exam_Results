
// SEARCH PAGE
const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const hallTicket = document
            .getElementById("hallTicket")
            .value.trim();

        const errorMessage = document.getElementById("errorMessage");

        errorMessage.textContent = "";

        if (!/^[a-zA-Z0-9-]+$/.test(hallTicket)) {
            errorMessage.textContent =
                "No results found for this Hall Ticket Number. Please check and try again.";
            return;
        }

        const pdfPath = `pdfs/${encodeURIComponent(hallTicket)}.pdf`;

        try {
            const response = await fetch(pdfPath, { method: "HEAD" });

            if (response.ok) {
                window.location.href =
                    `results.html?roll=${encodeURIComponent(hallTicket)}`;
            } else {
                errorMessage.textContent =
                    "No results found for this Hall Ticket Number. Please check and try again.";
            }
        } catch (error) {
            errorMessage.textContent =
                "Unable to check results. Please try again.";
        }
    });
}


// RESULTS PAGE
const pdfViewer = document.getElementById("pdfViewer");

if (pdfViewer) {
    const params = new URLSearchParams(window.location.search);
    const roll = params.get("roll");

    if (!roll || !/^[a-zA-Z0-9-]+$/.test(roll)) {
        window.location.replace("index.html");
    } else {
        pdfViewer.src =
            `pdfs/${encodeURIComponent(roll)}.pdf`;
    }

    document.getElementById("backButton")
        .addEventListener("click", function() {
            window.location.href = "index.html";
        });

    document.getElementById("printButton")
    .addEventListener("click", function() {

        if (pdfViewer.src) {
            pdfViewer.contentWindow.focus();
            pdfViewer.contentWindow.print();
        }

    });
}
