//
function script21808(): void {
    var int0 = 0;
    var int1 = 16;
    if (((script6431() == 1) && (IF_GETWIDTH(comp(1639, 3)) < struct_getparam(31708, 3484)))) {  // slayer_count:slayer_window_wrapper
        int0 = 4;
        int1 = 26;
    };
    IF_SETPOSITION(0, int0, 1, 0, comp(1639, 10));  // slayer_count:slayer_count
    IF_SETPOSITION(0, int1, 0, 0, comp(1639, 11));  // slayer_count:slayer_target
    return;
}