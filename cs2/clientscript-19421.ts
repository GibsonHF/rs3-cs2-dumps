//
function script19421(int0: number): void {
    if (((varclient_8613 == 1) || (varclient_8613 == 2))) {
        return;
    };
    if ((script9908() == 0)) {
        return;
    };
    var int0 = script8314(17);
    var int1 = script10405(17);
    varclient_8614 = (int0 + 1);
    varclient_8615 = 0;
    if ((int0 != -1)) {
        varclient_8615 = 1;
    };
    varclient_8616 = 0;
    varclient_8617 = 0;
    if ((script6431() == 1)) {
        varclient_8616 = 3;
        varclient_8614 = varbitclient_38843;
        varclient_8617 = (49 + 1);
        if ((((varbitclient_62744 == 49) || (varbitclient_62744 == 31)) || (varbitclient_62744 == 17))) {
            varclient_8617 = (varbitclient_62744 + 1);
        };
    } else if ((varbitplayer_27169 == 1)) {
        stack(17);
        script21716();
        script21720();
        varclient_8617 = ADD(1);
        if ((varbitclient_60445 == 1)) {
            if (((struct_getparam(int1, 9398) == 1) || (varbitclient_60444 == (17 + 1)))) {
                varclient_8616 = 2;
                varclient_8614 = varbitclient_60444;
            } else {
                varclient_8616 = 1;
                varclient_8614 = varbitclient_22877;
            };
        } else {
            varclient_8616 = 1;
            varclient_8614 = varbitclient_22877;
        };
    };
    varclient_8613 = 1;
    return;
}