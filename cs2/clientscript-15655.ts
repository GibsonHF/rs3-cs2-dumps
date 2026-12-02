//
function script15655(): void {
    if ((IF_GETHIDE(comp(744, 209)) == true)) {  // loginscreen:com_209
        IF_SETHIDE(false, comp(744, 209));  // loginscreen:com_209
        if ((PLATFORMTYPE() == 0)) {
            IF_SETENABLED(true, comp(744, 244));  // loginscreen:com_244
            IF_SETHIDE(false, comp(744, 244));  // loginscreen:com_244
            IF_SETPOSITION(0, 240, 1, 0, comp(744, 244));  // loginscreen:com_244
            IF_SETPOSITION(0, 294, 1, 0, comp(744, 246));  // loginscreen:32bit_warning
            IF_SETSIZE(300, 333, 0, 0, comp(744, 228));  // loginscreen:settings_language_text
        } else {
            IF_SETENABLED(false, comp(744, 244));  // loginscreen:com_244
            IF_SETHIDE(true, comp(744, 244));  // loginscreen:com_244
            IF_SETPOSITION(0, 240, 1, 0, comp(744, 246));  // loginscreen:32bit_warning
            IF_SETSIZE(300, 279, 0, 0, comp(744, 228));  // loginscreen:settings_language_text
        };
    } else {
        IF_SETHIDE(true, comp(744, 209));  // loginscreen:com_209
    };
    return;
}