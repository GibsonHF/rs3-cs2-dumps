//
function script21564(): void {
    var int1 = IF_GETWIDTH(comp(1218, 250));  // skillguide:overview_scroll_layer
    if ((IF_GETHIDE(comp(1218, 250)) == true)) {  // skillguide:overview_scroll_layer
        IF_SETONTIMER(callback(), comp(1218, 250));  // skillguide:overview_scroll_layer
        return;
    };
    if (((int1 <= 0) || (int1 == int0))) {
        return;
    };
    stack(varclient_1753);
    script21565();
    return;
}