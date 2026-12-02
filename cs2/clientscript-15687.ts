//
function script15687(int0: number): void {
    IF_SETHIDE(true, comp(744, 148));  // loginscreen:auth_input_group_graphic_active
    IF_SETHIDE(true, comp(744, 83));  // loginscreen:single_sign_on
    IF_SETHIDE(true, comp(744, 94));  // loginscreen:username_input_group_graphic_active
    IF_SETHIDE(true, comp(744, 174));  // loginscreen:com_174
    IF_SETHIDE(true, comp(744, 62));  // loginscreen:oauth2_layer
    IF_SETHIDE(true, comp(744, 173));  // loginscreen:login_progress_popup_password
    switch (int0) {
        case 14: {
            IF_SETHIDE(false, comp(744, 148));  // loginscreen:auth_input_group_graphic_active
            break;
        }
        case 13: {
            IF_SETHIDE(false, comp(744, 83));  // loginscreen:single_sign_on
            break;
        }
        case 16: {
            IF_SETHIDE(false, comp(744, 62));  // loginscreen:oauth2_layer
            break;
        }
        case 102: {
            IF_SETHIDE(false, comp(744, 174));  // loginscreen:com_174
            break;
        }
        default: {
            if ((PLATFORMTYPE() == 1)) {
                IF_SETHIDE(false, comp(744, 173));  // loginscreen:login_progress_popup_password
            } else if ((script15214() == 1)) {
                IF_SETHIDE(false, comp(744, 62));  // loginscreen:oauth2_layer
            } else {
                IF_SETHIDE(false, comp(744, 94));  // loginscreen:username_input_group_graphic_active
            };
            break;
        }
    };
    return;
}