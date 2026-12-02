//
function script21801(): void {
    var int0 = comp(37, 64);  // ms_smithing_makex:accordion_button_on_layer_2
    if ((IF_GETHIDE(int0) == true)) {
        IF_SETHIDE(false, int0);
        IF_SETGRAPHIC(24448 as graphic, comp(37, 63));  // ms_smithing_makex:accordion_button_layer_2
    } else {
        IF_SETHIDE(true, int0);
        IF_SETGRAPHIC(24449 as graphic, comp(37, 63));  // ms_smithing_makex:accordion_button_layer_2
    };
    return;
}