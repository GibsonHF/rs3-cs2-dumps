//
function script8290(int0: number): void {
    var int1 = IF_GETHIDE(comp(1477, 743));  // toplevel_v2:moveable_modal_overlay_border
    var int2 = IF_GETHIDE(comp(1477, 754));  // toplevel_v2:side_modal_window_close_button
    if (((int1 == true) && (int2 == true))) {
        return;
    };
    script3374(1001);
    script3374(1056);
    script8192();
    IF_SETHIDE(true, comp(1477, 743));  // toplevel_v2:moveable_modal_overlay_border
    IF_SETHIDE(true, comp(1477, 754));  // toplevel_v2:side_modal_window_close_button
    if ((int0 == 1)) {
        script6739(11);
    };
    script8808();
    if ((int1 == false)) {
        script20393(0, 2);
    };
    if ((int2 == false)) {
        script20393(0, 8);
    };
    return;
}