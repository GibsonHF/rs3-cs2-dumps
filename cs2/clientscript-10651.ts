//
function script10651(): void {
    if ((varbitplayer_678 == 1)) {
        IF_SETHIDE(false, comp(1311, 510));  // mtxmgt:secondary_colour_graphic
        IF_SETHIDE(true, comp(1311, 511));  // mtxmgt:title_options
    } else {
        IF_SETHIDE(true, comp(1311, 510));  // mtxmgt:secondary_colour_graphic
        IF_SETHIDE(false, comp(1311, 511));  // mtxmgt:title_options
    };
    if ((varbitplayer_673 == 2)) {
        script10653(varclient_4618, 1);
    } else {
        script7494();
        script7491(varclient_2699, varbitplayer_678, 0, varclient_6786);
        script6481(varclient_1964, varclient_1965);
    };
    return;
}