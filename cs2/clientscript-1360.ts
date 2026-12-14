//
function script1360(int0: number, int1: number): void {
    if ((script8584(int0) == 1)) {
        return;
    };
    IF_SETHIDE(false, comp(1924, 189));  // toplevel_v2_combat_bar_mobile_buttons:bar_selection_layer
    IF_SETONTIMER(callback(script1363, int1, 1, 0), int1);
    script1320(int0, 0);
    return;
}