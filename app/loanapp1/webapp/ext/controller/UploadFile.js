sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (MessageToast, Fragment) {
    "use strict";

    const handler = {
        // === Entry points for buttons ===
        UploadLoanJSON: function () {
            handler._openUploadDialog("json");
        },

        UploadPDFFile: function () {
            handler._openUploadDialog("pdf");
        },

        // === Open correct fragment ===
        _openUploadDialog: function (type) {
            handler._uploadType = type;

            // Fragment + element IDs per type
            const fragmentName =
                type === "pdf"
                    ? "invoiceapptwo.webapp.ext.fragment.UploadPDFFile"
                    : "invoiceapptwo.webapp.ext.fragment.UploadJSONFile";

            handler._fragmentConfig = {
                dialogId: type === "pdf" ? "pdfUploadDialog" : "jsonUploadDialog",
                uploaderId: type === "pdf" ? "loanPDFUploader" : "loanJSONUploader",
                attachBtnId: type === "pdf" ? "pdfAttach" : "attachButton",
                cancelBtnId: type === "pdf" ? "pdfCancel" : "_IDGenButton",
            };

            if (handler._fileUploadDialog) {
                handler._fileUploadDialog.destroy();
                handler._fileUploadDialog = null;
            }


            console.log("loading: ", fragmentName);
            Fragment.load({
                name: fragmentName,
                controller: {
                    onFileSelected: handler.onFileSelected.bind(handler),
                    onAttachPressed: handler.onAttachPressed.bind(handler),
                    onCancelPressed: handler.onCancelPressed.bind(handler)
                }
            }).then(function (oDialog) {
                handler._fileUploadDialog = oDialog;
                handler._fileUploadDialog.open();
            });
        },

        // === File selected: enable attach button ===
        onFileSelected: function (oEvent) {
            const oFileUploader = oEvent.getSource();
            const { attachBtnId } = handler._fragmentConfig;
            const oAttachButton = sap.ui.getCore().byId(attachBtnId);
            oAttachButton.setEnabled(oFileUploader.getValue() !== "");
        },

        // === Attach pressed: upload logic ===
        onAttachPressed: async function () {
            const { uploaderId } = handler._fragmentConfig;
            const oFileUploader = sap.ui.getCore().byId(uploaderId);
            const file = oFileUploader.oFileUpload && oFileUploader.oFileUpload.files[0];

            if (!file) {
                MessageToast.show("Please select a file first");
                return;
            }

            const type = handler._uploadType;

            try {
                let body;
                const contentType = "application/json";

                if (type === "json") {
                    // JSON file
                    const text = await file.text();
                    const parsed = JSON.parse(text);
                    body = JSON.stringify({ file: JSON.stringify(parsed) });
                } else {
                    // PDF file
                    const arrayBuffer = await file.arrayBuffer();
                    const base64 = btoa(
                        new Uint8Array(arrayBuffer).reduce(
                            (data, byte) => data + String.fromCharCode(byte),
                            ""
                        )
                    );
                    body = JSON.stringify({ file: base64 });
                }

                const endpoint =
                    type === "json"
                        ? "/LoanService/createLoanFromJSON"
                        : "/LoanService/createLoanFromPDF";

                const response = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": contentType },
                    body
                });

                if (!response.ok) throw new Error(`Backend error: ${response.statusText}`);

                const result = await response.json();
                console.log("Backend result:", result);
                MessageToast.show(`Loan created successfully from ${file.name}`);
            } catch (err) {
                console.error("Error processing file:", err);
                MessageToast.show(`Error: ${err.message}`);
            }

            handler._cleanup();
        },

        // === Cancel pressed ===
        onCancelPressed: function () {
            handler._cleanup();
        },

        // === Cleanup ===
        _cleanup: function () {
            const { dialogId, uploaderId } = handler._fragmentConfig || {};
            const oDialog = sap.ui.getCore().byId(dialogId);
            const oFileUploader = sap.ui.getCore().byId(uploaderId);

            if (oDialog) oDialog.close();
            if (oFileUploader) oFileUploader.clear();

            handler._fileUploadDialog = null;
            handler._fragmentConfig = null;
            handler._uploadType = null;
        }
    };

    return handler;
});
