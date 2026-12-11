//
function script15655(): void {
    if ((IF_GETHIDE(comp(744, 209)) == true)) {  // loginscreen:settings_layer
        IF_SETHIDE(false, comp(744, 209));  // loginscreen:settings_layer
        if ((PLATFORMTYPE() == 0)) {
            IF_SETENABLED(true, comp(744, 244));  // loginscreen:show_login_username_window
            IF_SETHIDE(false, comp(744, 244));  // loginscreen:show_login_username_window
            IF_SETPOSITION(0, 240, 1, 0, comp(744, 244));  // loginscreen:show_login_username_window
            IF_SETPOSITION(0, 294, 1, 0, comp(744, 246));  // loginscreen:quit_option
            IF_SETSIZE(300, 333, 0, 0, comp(744, 228));  // loginscreen:desktop_settings_root
        } else {
            IF_SETENABLED(false, comp(744, 244));  // loginscreen:show_login_username_window
            IF_SETHIDE(true, comp(744, 244));  // loginscreen:show_login_username_window
            IF_SETPOSITION(0, 240, 1, 0, comp(744, 246));  // loginscreen:quit_option
            IF_SETSIZE(300, 279, 0, 0, comp(744, 228));  // loginscreen:desktop_settings_root
        };
    } else {
        IF_SETHIDE(true, comp(744, 209));  // loginscreen:settings_layer
    };
    return;
}