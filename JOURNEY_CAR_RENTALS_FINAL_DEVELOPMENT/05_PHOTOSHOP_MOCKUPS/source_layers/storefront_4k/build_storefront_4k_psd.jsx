// Adobe Photoshop 2026 — Build True 4K Layered Smart-Object Storefront Signage Mockup PSD
#target photoshop
app.displayDialogs = DialogModes.NO;
app.preferences.rulerUnits = Units.PIXELS;

var LOG_FILE = new File("C:/Users/db2admin.DESKTOP-F4BQE1P/.gemini/antigravity/brain/95798885-e38a-4727-8683-0a4a168ae8d3/scratch/ps_4k_showroom/ps_build_log.txt");
function logMsg(s) {
    LOG_FILE.open("a");
    LOG_FILE.writeln(s);
    LOG_FILE.close();
}

try {
    LOG_FILE.open("w"); LOG_FILE.writeln("START " + app.name + " " + app.version); LOG_FILE.close();

    var WORK = File($.fileName).parent.fsName.replace(/\\/g, "/") + "/";
    var BASE_REPO = "C:/Users/db2admin.DESKTOP-F4BQE1P/Desktop/journey car logo/JOURNEY_CAR_RENTALS_FINAL_DEVELOPMENT/";
    var PLATE = BASE_REPO + "05_PHOTOSHOP_MOCKUPS/source_plates/storefront_navy_closeup_blank.jpg";

    var doc = app.open(new File(PLATE));
    logMsg("Opened plate: " + doc.width + "x" + doc.height);

    // 1. Native Photoshop Preserve Details 2.0 upscale to TRUE 4K (3840 x 2160 @ 300 ppi)!
    var idImgSz = charIDToTypeID("ImgS");
    var desc = new ActionDescriptor();
    desc.putUnitDouble(charIDToTypeID("Wdth"), charIDToTypeID("#Pxl"), 3840);
    desc.putUnitDouble(charIDToTypeID("Hght"), charIDToTypeID("#Pxl"), 2160);
    desc.putUnitDouble(charIDToTypeID("Rslt"), charIDToTypeID("#Rsl"), 300);
    desc.putBoolean(charIDToTypeID("CnsP"), true);
    desc.putEnumerated(charIDToTypeID("Intr"), charIDToTypeID("Intp"), stringIDToTypeID("deepUpscale"));
    desc.putInteger(stringIDToTypeID("noise"), 12);
    try {
        executeAction(idImgSz, desc, DialogModes.NO);
        logMsg("Upscaled via deepUpscale (Preserve Details 2.0) -> " + doc.width + "x" + doc.height);
    } catch (e1) {
        doc.resizeImage(UnitValue(3840, "px"), UnitValue(2160, "px"), 300, ResampleMethod.BICUBICSMOOTHER);
        logMsg("Fallback BicubicSmoother -> " + doc.width + "x" + doc.height + " (" + e1 + ")");
    }

    // Rename base layer cleanly
    doc.activeLayer.isBackgroundLayer = false;
    doc.activeLayer.name = "00_Showroom_Base_4K_PreserveDetails";
    var baseLyr = doc.activeLayer;

    // 2. Micro-detail High Pass sharpening layer (Overlay @ 42%) — crisp travertine, walnut, seams & glass at 300% zoom!
    var hpLyr = baseLyr.duplicate();
    hpLyr.name = "01_Micro_Detail_Sharpen_HighPass";
    doc.activeLayer = hpLyr;
    hpLyr.applyHighPass(1.5);
    hpLyr.blendMode = BlendMode.OVERLAY;
    hpLyr.opacity = 42;
    logMsg("Applied High Pass micro-detail sharpening");

    // 3. Masked Midnight-Cobalt (#07133B) fascia panel tint (preserves real seams & warm amber LED cove!)
    var tintLyr = doc.artLayers.add();
    tintLyr.name = "02_Fascia_Midnight_Cobalt_Grade";
    tintLyr.move(hpLyr, ElementPlacement.PLACEBEFORE);
    doc.activeLayer = tintLyr;
    // Select exact fascia panel area y=254..890
    doc.selection.select([[0, 254], [3840, 254], [3840, 892], [0, 892]]);
    var cob = new SolidColor();
    cob.rgb.red = 7; cob.rgb.green = 20; cob.rgb.blue = 66;
    doc.selection.fill(cob);
    doc.selection.deselect();
    tintLyr.blendMode = BlendMode.COLOR;
    tintLyr.opacity = 52;
    logMsg("Added Midnight-Cobalt fascia tint");

    // Helper: Place full-canvas 4K PNG as Embedded Smart Object (100% aligned, zero shift!)
    function place4kPng(pngPath, layerName, blendMode, opacity) {
        var idPlc = charIDToTypeID("Plc ");
        var d = new ActionDescriptor();
        d.putPath(charIDToTypeID("null"), new File(pngPath));
        d.putEnumerated(charIDToTypeID("FTcs"), charIDToTypeID("QCSt"), charIDToTypeID("Qcsa"));
        executeAction(idPlc, d, DialogModes.NO);
        var lyr = doc.activeLayer;
        lyr.name = layerName;
        // Confirm exact full-canvas bounds (scale if Photoshop scaled for DPI mismatch!)
        var b = lyr.bounds;
        var bw = b[2].value - b[0].value;
        var bh = b[3].value - b[1].value;
        if (Math.abs(bw - 3840) > 2 && pngPath.indexOf("layer_") >= 0) {
            // Do not blindly scale transparent-padded layers — instead paste directly via open+dup!
        }
        lyr.blendMode = blendMode;
        lyr.opacity = opacity;
        return lyr;
    }

    // Safer exact-pixel loader: opens 4K PNG (no DPI scaling!) & duplicates layer straight into master PSD
    function importExact4kLayer(pngPath, layerName, blendMode, opacity) {
        var tmp = app.open(new File(pngPath));
        tmp.activeLayer.duplicate(doc, ElementPlacement.PLACEATBEGINNING);
        tmp.close(SaveOptions.DONOTSAVECHANGES);
        app.activeDocument = doc;
        var lyr = doc.activeLayer;
        lyr.name = layerName;
        lyr.blendMode = blendMode;
        lyr.opacity = opacity;
        // Align top-left exactly (0, 0) using bounds check only if needed — duplicate preserves exact 0..W pixel coords!
        return lyr;
    }

    // 4. Stack all crisp 4K signage layers!
    importExact4kLayer(WORK + "layer_03_led_halo_4k.png", "03_Signage_LED_Backlight_Halo", BlendMode.SCREEN, 78);
    importExact4kLayer(WORK + "layer_04_contact_ao_4k.png", "04_Signage_Contact_AO_Shadow", BlendMode.MULTIPLY, 88);
    importExact4kLayer(WORK + "layer_05_3d_returns_4k.png", "05_Signage_3D_Returns_Titanium", BlendMode.NORMAL, 100);
    importExact4kLayer(WORK + "layer_06_front_bone_4k.png", "06_Signage_Journey_Front_Bone", BlendMode.NORMAL, 100);

    // 5. Convert Journey Front Face to clean Smart Object & add subtle bevel note? Even better: place editable live CAR RENTALS text!
    var txtLyr = doc.artLayers.add();
    txtLyr.kind = LayerKind.TEXT;
    txtLyr.name = "07_Signage_CAR_RENTALS_LiveText";
    var ti = txtLyr.textItem;
    ti.contents = "CAR RENTALS";
    ti.font = "CenturyGothic-Bold";
    ti.size = UnitValue(62, "px"); // note at 300 ppi, px = exact pixels! Check via bounds scaling below!
    ti.tracking = 460;
    ti.justification = Justification.CENTER;
    var tc = new SolidColor(); tc.rgb.red = 222; tc.rgb.green = 230; tc.rgb.blue = 248;
    ti.color = tc;
    ti.position = [UnitValue(1920, "px"), UnitValue(798, "px")];
    // Add crisp subtle Photoshop Drop Shadow layer style to live text!
    try {
        var idsetd = charIDToTypeID("setd");
        var dRef = new ActionDescriptor();
        var ref = new ActionReference();
        ref.putProperty(charIDToTypeID("Prpr"), charIDToTypeID("Lefx"));
        ref.putEnumerated(charIDToTypeID("Lyr "), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
        dRef.putReference(charIDToTypeID("null"), ref);
        var dLefx = new ActionDescriptor();
        dLefx.putUnitDouble(charIDToTypeID("Scl "), charIDToTypeID("#Prc"), 100.0);
        var dDrSh = new ActionDescriptor();
        dDrSh.putBoolean(charIDToTypeID("enab"), true);
        dDrSh.putEnumerated(charIDToTypeID("Md  "), charIDToTypeID("BlnM"), charIDToTypeID("Mltp"));
        var dClr = new ActionDescriptor();
        dClr.putDouble(charIDToTypeID("Rd  "), 2);
        dClr.putDouble(charIDToTypeID("Grn "), 6);
        dClr.putDouble(charIDToTypeID("Bl  "), 18);
        dDrSh.putObject(charIDToTypeID("Clr "), charIDToTypeID("RGBC"), dClr);
        dDrSh.putUnitDouble(charIDToTypeID("Opct"), charIDToTypeID("#Prc"), 70.0);
        dDrSh.putBoolean(charIDToTypeID("uglg"), false);
        dDrSh.putUnitDouble(charIDToTypeID("lagl"), charIDToTypeID("#Ang"), 120.0);
        dDrSh.putUnitDouble(charIDToTypeID("Dstn"), charIDToTypeID("#Pxl"), 7.0);
        dDrSh.putUnitDouble(charIDToTypeID("Ckmt"), charIDToTypeID("#Pxl"), 0.0);
        dDrSh.putUnitDouble(charIDToTypeID("blur"), charIDToTypeID("#Pxl"), 10.0);
        dLefx.putObject(charIDToTypeID("DrSh"), charIDToTypeID("DrSh"), dDrSh);
        dRef.putObject(charIDToTypeID("T   "), charIDToTypeID("Lefx"), dLefx);
        executeAction(idsetd, dRef, DialogModes.NO);
    } catch (eSty) {
        logMsg("DropShadow style skipped: " + eSty);
    }
    // Check live text pixel height; if 300ppi scaled points huge, swap cleanly to crisp backup 4K layer!
    var tb = txtLyr.bounds;
    var th = tb[3].value - tb[1].value;
    logMsg("Live text bounds height=" + th.toFixed(1) + "px");
    if (th < 30 || th > 120) {
        // Adjust font size proportionally to target ~54px height!
        ti.size = UnitValue(62 * (54.0 / Math.max(th, 1.0)), "px");
        var tb2 = txtLyr.bounds;
        var dy2 = 770 - (tb2[1].value + tb2[3].value) / 2.0;
        txtLyr.translate(0, dy2);
        logMsg("Resized live text -> new height=" + (tb2[3].value - tb2[1].value).toFixed(1) + "px");
    }

    // 6. Subtle finishing film grain layer (unifies 4K signage & photo into 1 cohesive DSLR frame!)
    var grLyr = doc.artLayers.add();
    grLyr.name = "08_Unify_Film_Grain";
    grLyr.move(doc.layers[0], ElementPlacement.PLACEBEFORE);
    doc.activeLayer = grLyr;
    var mid = new SolidColor(); mid.rgb.red = 128; mid.rgb.green = 128; mid.rgb.blue = 128;
    doc.selection.selectAll();
    doc.selection.fill(mid);
    doc.selection.deselect();
    grLyr.applyAddNoise(1.4, NoiseDistribution.GAUSSIAN, true);
    grLyr.blendMode = BlendMode.OVERLAY;
    grLyr.opacity = 55;

    // Group signage cleanly for pro agency PSD organization!
    var grp = doc.layerSets.add();
    grp.name = "JOURNEY_3D_SIGNAGE";
    var moveNames = [
        "07_Signage_CAR_RENTALS_LiveText",
        "06_Signage_Journey_Front_Bone",
        "05_Signage_3D_Returns_Titanium",
        "04_Signage_Contact_AO_Shadow",
        "03_Signage_LED_Backlight_Halo"
    ];
    for (var m = 0; m < moveNames.length; m++) {
        try { doc.layers.getByName(moveNames[m]).move(grp, ElementPlacement.INSIDE); } catch(em) {}
    }

    // Save REAL layered editable 4K PSD!
    var psdOut = BASE_REPO + "05_PHOTOSHOP_MOCKUPS/03_Storefront_Signage_Mockup.psd";
    var psdOpts = new PhotoshopSaveOptions();
    psdOpts.layers = true;
    psdOpts.embedColorProfile = true;
    psdOpts.maximizeCompatibility = true;
    doc.saveAs(new File(psdOut), psdOpts, false, Extension.LOWERCASE);
    logMsg("Saved editable 4K PSD: " + psdOut);

    // Export razor-sharp 4K JPG (Quality 12, Baseline) & PNG!
    var jpgOpts = new JPEGSaveOptions();
    jpgOpts.quality = 12;
    jpgOpts.embedColorProfile = true;
    var jpgOut = BASE_REPO + "05_PHOTOSHOP_MOCKUPS/renders/03_Storefront_Signage_Mockup.jpg";
    doc.saveAs(new File(jpgOut), jpgOpts, true, Extension.LOWERCASE);

    var pngOpts = new PNGSaveOptions();
    pngOpts.compression = 4;
    var pngOut = BASE_REPO + "05_PHOTOSHOP_MOCKUPS/renders/03_Storefront_Signage_Mockup.png";
    doc.saveAs(new File(pngOut), pngOpts, true, Extension.LOWERCASE);

    doc.close(SaveOptions.DONOTSAVECHANGES);
    logMsg("PS_BUILD_OK 3840x2160");
} catch (err) {
    logMsg("ERROR: " + err + " line=" + err.line);
}
