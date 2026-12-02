//
function script2600(int0: number): void {
    if ((int0 == 0)) {
        IF_SETHIDE(false, comp(37, 138));  // ms_smithing_makex:accordion_button_layer_9
        IF_SETPOSITION(0, 69, 0, 0, comp(37, 160));  // ms_smithing_makex:info_upgrade_1_build
        script8421(2424833, 2425010, 2424834, 2425011, "Smithing", 21218, -1, 1, -1, -1);
    } else {
        IF_SETHIDE(true, comp(37, 138));  // ms_smithing_makex:accordion_button_layer_9
        IF_SETPOSITION(0, 39, 0, 0, comp(37, 160));  // ms_smithing_makex:info_upgrade_1_build
        script8421(2424833, 2425010, 2424834, 2425011, "Smelting", 21218, -1, 1, -1, -1);
    };
    return;
}