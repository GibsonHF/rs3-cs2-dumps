//
function script9069(int0: number): void {
    switch (int0) {
        case 100: {
            if ((varclient_174 == 100)) {
                IF_SENDTOFRONT(comp(744, 99));  // loginscreen:username_bg_left_5
            } else {
                IF_SENDTOFRONT(comp(744, 107));  // loginscreen:username
            };
            break;
        }
        case 101: {
            if ((varclient_174 == 101)) {
                IF_SENDTOFRONT(comp(744, 122));  // loginscreen:username_bg_left_3
            } else {
                IF_SENDTOFRONT(comp(744, 130));  // loginscreen:password
            };
            break;
        }
        case 114: {
            if ((varclient_174 == 114)) {
                IF_SENDTOFRONT(comp(744, 153));  // loginscreen:com_153
            } else {
                IF_SENDTOFRONT(comp(744, 161));  // loginscreen:auth_input_text
            };
            break;
        }
    };
    return;
}