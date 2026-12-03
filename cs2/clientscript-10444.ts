//
function script10444(): void {
    var int0 = comp(1477, 938);
    var int1 = comp(1477, 943);
    switch (IF_GETTOP()) {
        case 906: {
            int0 = comp(906, 160);  // lobbyscreen:dropdown_background
            int1 = comp(906, 165);  // lobbyscreen:dropdown_build
            break;
        }
        case 744: {
            int0 = comp(744, 364);  // loginscreen:popup_content_layer_8
            int1 = comp(744, 369);  // loginscreen:32bit_warning_border
            break;
        }
        default: {
            int0 = comp(1477, 938);
            int1 = comp(1477, 943);
            break;
        }
    };
    if ((IF_FIND(int0) == 1)) {
        CC_SETHIDE(true);
        CC_SETONTIMER(callback());
        cc_setparam(4514, 1);
        cc_setparam(4516, -1);
        cc_setparam(4518, -1);
        cc_setparam(4517, -1);
        cc_setparam(4515, 0);
    };
    CC_DELETEALL(int1);
    return;
}