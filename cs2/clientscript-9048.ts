//
function script9048(int0: number): void {
    if ((int0 == false)) {
        script7998();
    } else {
        script7997();
    };
    script1306(int0, 0);
    IF_SETHIDE(int0, comp(1477, 600));  // toplevel_v2:combat_mode_icon_window
    IF_SETHIDE(int0, comp(1477, 830));  // toplevel_v2:context_sub_menu_layer
    IF_SETHIDE(int0, comp(1477, 861));  // toplevel_v2:fixed_overlay_windows
    IF_SETHIDE(int0, comp(1477, 929));
    IF_SETHIDE(int0, comp(1477, 956));
    IF_SETHIDE(int0, comp(1477, 850));  // toplevel_v2:escape_menu
    IF_SETHIDE(int0, comp(1477, 924));
    IF_SETHIDE(int0, comp(1477, 632));  // toplevel_v2:maindebug_window_border
    return;
}