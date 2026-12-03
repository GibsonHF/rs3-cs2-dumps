//
function script10442(): void {
    var int0 = comp(1477, 938);
    switch (IF_GETTOP()) {
        case 906: {
            int0 = comp(906, 160);  // lobbyscreen:dropdown_background
            break;
        }
        case 744: {
            int0 = comp(744, 364);  // loginscreen:popup_content_layer_8
            break;
        }
        default: {
            int0 = comp(1477, 938);
            break;
        }
    };
    if ((IF_FIND(int0) == 1)) {
        if ((script13128(cc_getparam(4516), varplayer_4735) == 1)) {
            script10444();
        } else if ((cc_getparam(4517) != varplayer_4734)) {
            script10444();
        };
    };
    return;
}