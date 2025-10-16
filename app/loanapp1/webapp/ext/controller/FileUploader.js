sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (MessageToast, Fragment) {
    "use strict";

    const handler = {
        // Keep refs per type
        _dialogs: {},

        // === Entry points ===
        UploadLoanJSON() {
            handler._openUploadDialog("json");
        },

        UploadPDFFile() {
            handler._openUploadDialog("pdf");
        },

        // === Load + open fragment ===
        async _openUploadDialog(type) {
            handler._uploadType = type;

            const fragmentName =
                type === "pdf"
                    ? "loanapp1.webapp.ext.fragment.UploadPDFFile"
                    : "loanapp1.webapp.ext.fragment.UploadJSONFile";

            const cfg = {
                dialogId: type === "pdf" ? "pdfUploadDialog" : "jsonUploadDialog",
                uploaderId: type === "pdf" ? "loanPDFUploader" : "loanJSONUploader",
                attachBtnId: type === "pdf" ? "pdfAttach" : "attachButton",
                cancelBtnId: type === "pdf" ? "pdfCancel" : "_IDGenButton"
            };
            handler._fragmentConfig = cfg;

            // If we already loaded this dialog, just open it
            if (handler._dialogs[type]) {
                handler._dialogs[type].open();
                return;
            }

            console.log("loading fragment: " + fragmentName + " with controller: " + handler);
            // Otherwise, load new fragment
            const oDialog = await Fragment.load({
                name: fragmentName,
                controller: handler  // << pass the actual handler
            });

            // cache and open
            handler._dialogs[type] = oDialog;
            oDialog.open();
        },

        // === Enable attach button ===
        onFileSelected(oEvent) {
            const { attachBtnId } = handler._fragmentConfig;
            const oAttachButton = sap.ui.getCore().byId(attachBtnId);
            oAttachButton.setEnabled(oEvent.getSource().getValue() !== "");
        },

        // === Attach pressed ===
        async onAttachPressed() {
            const { uploaderId } = handler._fragmentConfig;
            const oFileUploader = sap.ui.getCore().byId(uploaderId);
            const file = oFileUploader.oFileUpload && oFileUploader.oFileUpload.files[0];
            if (!file) return MessageToast.show("Please select a file first");

            const type = handler._uploadType;

            try {
                let body;
                if (type === "json") {
                    const text = await file.text();
                    body = JSON.stringify({ file: text });
                } else {
                    const arrayBuffer = await file.arrayBuffer();
                    const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
                    body = JSON.stringify({ file: base64 });
                }

                const endpoint =
                    type === "json"
                        ? "/LoanService/createLoanFromJSON"
                        : "/LoanService/createLoanFromPDF";

                const res = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body
                });
                if (!res.ok) throw new Error(res.statusText);

                MessageToast.show(`Loan created from ${file.name}`);
            } catch (err) {
                console.error(err);
                MessageToast.show(`Error: ${err.message}`);
            }

            handler._cleanup();
        },

        onCancelPressed() {
            handler._cleanup();
        },

        // === Cleanup ===
        _cleanup() {
            const { dialogId, uploaderId } = handler._fragmentConfig || {};
            const oDialog = sap.ui.getCore().byId(dialogId);
            const oUploader = sap.ui.getCore().byId(uploaderId);
            if (oDialog) oDialog.close();
            if (oUploader) oUploader.clear();
            handler._uploadType = null;
        }
    };

    return handler;
});
