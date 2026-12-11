//
function script9069(int0: number): void {
    switch (int0) {
        case 100: {
            if ((varclient_174 == 100)) {
                IF_SENDTOFRONT(comp(744, 99));  // loginscreen:username_input_group_graphic_active
            } else {
                IF_SENDTOFRONT(comp(744, 107));  // loginscreen:username_input_group_graphic_normal
            };
            break;
        }
        case 101: {
            if ((varclient_174 == 101)) {
                IF_SENDTOFRONT(comp(744, 122));  // loginscreen:password_input_group_graphic_active
            } else {
                IF_SENDTOFRONT(comp(744, 130));  // loginscreen:password_input_group_graphic_normal
            };
            break;
        }
        case 114: {
            if ((varclient_174 == 114)) {
                IF_SENDTOFRONT(comp(744, 153));  // loginscreen:auth_input_group_graphic_active
            } else {
                IF_SENDTOFRONT(comp(744, 161));  // loginscreen:auth_input_group_graphic_normal
            };
            break;
        }
    };
    return;
}