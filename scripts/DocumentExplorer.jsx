#target indesign

// Document Explorer v1.0. The wrapper keeps our variables local.
(function () {
    if (app.documents.length === 0) {
        alert("Document Explorer: Open a document first.");
        return;
    }

    var doc = app.activeDocument;
    var lines = [
        "Document: " + doc.name,
        "Pages: " + doc.pages.length + "    Spreads: " + doc.spreads.length,
        "Facing pages: " + (doc.documentPreferences.facingPages ? "Yes" : "No")
    ];

    // Both InDesign collections and style arrays support length and indexing.
    function listNames(title, items) {
        var count = items.length;
        lines.push("", title + " (" + count + ")");
        for (var i = 0; i < count; i++) {
            try {
                lines.push("    " + items[i].name);
            } catch (error) {
                lines.push("    [Name unavailable]");
            }
        }
    }

    listNames("Paragraph styles", doc.allParagraphStyles);
    listNames("Character styles", doc.allCharacterStyles);
    listNames("Object styles", doc.allObjectStyles);
    listNames("Table styles", doc.allTableStyles);
    listNames("Cell styles", doc.allCellStyles);
    listNames("Swatches", doc.swatches);
    listNames("Fonts", doc.fonts);
    listNames("Layers", doc.layers);
    // The scripting API still calls parents master spreads.
    listNames("Parent spreads", doc.masterSpreads);

    // Start with graphics so linked text files do not appear as images.
    var graphics = doc.allGraphics;
    var links = [];
    var unavailable = 0;
    for (var i = 0; i < graphics.length; i++) {
        try {
            var link = graphics[i].itemLink;
            if (link && link.isValid && link.status !== LinkStatus.LINK_EMBEDDED) {
                links.push(link);
            }
        } catch (error) {
            unavailable++;
        }
    }
    listNames("Linked images and graphics", links);
    if (unavailable) {
        lines.push("Graphics that could not be checked: " + unavailable);
    }

    // Only the dialog receives new values. Nothing is written to the document.
    var dialog = new Window("dialog", "Document Explorer");
    var report = dialog.add("edittext", undefined, lines.join("\r\n"),
        {multiline: true, readonly: true, scrolling: true});
    report.preferredSize = [480, 380];
    dialog.add("button", undefined, "Close", {name: "ok"});
    dialog.show();
})();
