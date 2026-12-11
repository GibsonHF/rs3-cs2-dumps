//
function script21801(): void {
    var int0 = comp(37, 64);  // ms_smithing_makex:filter_layer
    if ((IF_GETHIDE(int0) == true)) {
        IF_SETHIDE(false, int0);
        IF_SETGRAPHIC(24448 as graphic, comp(37, 63));  // ms_smithing_makex:filter_button_graphic
    } else {
        IF_SETHIDE(true, int0);
        IF_SETGRAPHIC(24449 as graphic, comp(37, 63));  // ms_smithing_makex:filter_button_graphic
    };
    return;
}