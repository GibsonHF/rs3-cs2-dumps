//
function script21575(): void {
    var int0 = comp(1218, 262);  // skillguide:filter_dropdown
    if ((IF_GETHIDE(int0) == true)) {
        IF_SETHIDE(false, int0);
        IF_SETGRAPHIC(24448 as graphic, comp(1218, 269));
    } else {
        script21576();
    };
    return;
}