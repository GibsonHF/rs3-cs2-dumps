//
function script8210(int0: number, int1: number, string0: string): void {
    if ((varclient_8581 > 0)) {
        stack(string0);
        script21548();
        return;
    };
    IF_SETTEXT("", comp(1444, 1055));  // toplevel_v2_keyboard_settings:combat_bar_18_keybind
    IF_SETHIDE(false, comp(1444, 1053));  // toplevel_v2_keyboard_settings:combat_bar_18_keybind_layer
    script4161(94635038, 180);
    if ((int0 != -1)) {
        IF_SETONCLICK(callback(script8199, int0, int1), comp(1444, 1053));  // toplevel_v2_keyboard_settings:combat_bar_18_keybind_layer
    } else {
        IF_SETONCLICK(callback(), comp(1444, 1053));  // toplevel_v2_keyboard_settings:combat_bar_18_keybind_layer
    };
    IF_SETONTIMER(callback(script8211, -2147483645, 94635038, 94635039, string0, (CLIENTCLOCK() + 200)), comp(1444, 1053));  // toplevel_v2_keyboard_settings:combat_bar_18_keybind_layer
    return;
}