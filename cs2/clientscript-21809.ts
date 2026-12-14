//
function script21809(): void {
    var int0 = script6431();
    IF_SETNOCLICKTHROUGH(int0, comp(1639, 3));  // slayer_count:slayer_window_wrapper
    IF_SETHIDE(int0, comp(1639, 0));  // slayer_count:arrowup
    IF_SETHIDE(int0, comp(1639, 16));  // slayer_count:arrowdown
    if ((int0 == 1)) {
        IF_SETSIZE(0, 0, 1, 1, comp(1639, 6));  // slayer_count:graphic_layer
        IF_SETSIZE(20, 20, 0, 0, comp(1639, 4));  // slayer_count:slayer_graphic
        IF_SETPOSITION(0, 0, 2, 0, comp(1639, 4));  // slayer_count:slayer_graphic
    } else {
        IF_SETSIZE(20, 20, 0, 0, comp(1639, 6));  // slayer_count:graphic_layer
        IF_SETSIZE(0, 0, 1, 1, comp(1639, 4));  // slayer_count:slayer_graphic
        IF_SETPOSITION(0, 0, 1, 1, comp(1639, 4));  // slayer_count:slayer_graphic
    };
    return;
}