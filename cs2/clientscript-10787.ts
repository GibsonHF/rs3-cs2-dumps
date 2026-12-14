//
function script10787(): void {
    if ((script6354(126091460) == 0)) {
        return;
    };
    if ((script1931() == 1)) {
        IF_SETHIDE(false, comp(1924, 196));
        IF_SETPOSITION(0, 0, 1, 0, comp(1924, 187));  // toplevel_v2_combat_bar_mobile_buttons:swap_action_bars_layer
        IF_SETPOSITION(0, 93, 1, 0, comp(1924, 184));  // toplevel_v2_combat_bar_mobile_buttons:action_bar_selection_layer
        if ((varplayer_13847 == 1)) {
            IF_SETTEXT("M", comp(1924, 198));
            IF_SETOP(1, "Switch to Single-target", comp(1924, 196));
        } else {
            IF_SETTEXT("S", comp(1924, 198));
            IF_SETOP(1, "Switch to Multi-target", comp(1924, 196));
        };
    } else {
        IF_SETHIDE(true, comp(1924, 196));
        IF_CLEAROPS(comp(1924, 196));
        IF_SETPOSITION(0, 20, 1, 0, comp(1924, 187));  // toplevel_v2_combat_bar_mobile_buttons:swap_action_bars_layer
        IF_SETPOSITION(0, 85, 1, 0, comp(1924, 184));  // toplevel_v2_combat_bar_mobile_buttons:action_bar_selection_layer
    };
    return;
}