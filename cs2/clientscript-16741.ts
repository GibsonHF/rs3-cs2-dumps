//
function script16741(int0: number): void {
    var string0 = "";
    switch (int0) {
        case 48758900:
        case 48759025: {
            if ((varclient_3681 == 1)) {
                varclient_3682 = 1;
                varclient_3681 = 0;
                varclient_3683 = "";
            } else {
                varclient_3681 = 1;
                varclient_3682 = 0;
            };
            if ((CC_FIND(comp(744, 116), 0) == 1)) {  // loginscreen:password_input_group_graphic
                script16740(varclient_3681);
            };
            if ((CC_FIND(comp(744, 241), 0) == 1)) {  // loginscreen:settings_border
                script16740(varclient_3681);
            };
            break;
        }
        case 48758901:
        case 48759026: {
            varclient_6406 = (1 - varclient_6406);
            string0 = script1346(varclient_2576);
            IF_SETTEXT(string0, comp(744, 112));  // loginscreen:toggle_hide_username_login
            if ((varclient_174 == 100)) {
                script3237(48758895, 48758896, 48758897, string0, 100, 212);
            };
            if ((CC_FIND(comp(744, 117), 0) == 1)) {  // loginscreen:password_input_group_graphic_active
                script16740(varclient_6406);
            };
            if ((CC_FIND(comp(744, 242), 0) == 1)) {  // loginscreen:settings_close
                script16740(varclient_6406);
            };
            break;
        }
    };
    return;
}