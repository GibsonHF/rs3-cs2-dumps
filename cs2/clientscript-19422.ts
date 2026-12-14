//
function script19422(int0: number): void {
    if (((varclient_8613 != 2) || (int0 == 17))) {
        return;
    };
    if ((script6431() == 1)) {
        if ((varclient_8616 == 3)) {
            stack(int0);
            script21716();
            stack(17);
            script21716();
            if (BRANCH_EQUALS()) {
                varclient_8617 = (int0 + 1);
            };
        };
        if (((varclient_8616 == 3) && (varbitclient_38843 == (int0 + 1)))) {
            varclient_8614 = (int0 + 1);
        };
    } else if ((varbitplayer_27169 == 1)) {
        stack(int0);
        script21716();
        stack(17);
        script21716();
        if (BRANCH_EQUALS()) {
            varclient_8617 = (int0 + 1);
        };
        if ((varclient_8616 == 2)) {
            if ((varbitclient_60444 == (int0 + 1))) {
                varclient_8614 = (int0 + 1);
            } else if (((varclient_8616 == 1) && (varbitclient_22877 == (int0 + 1)))) {
                varclient_8614 = (int0 + 1);
            };
        } else if (((varclient_8616 == 1) && (varbitclient_22877 == (int0 + 1)))) {
            varclient_8614 = (int0 + 1);
        };
    } else if ((script8314(17) == int0)) {
        varclient_8614 = (int0 + 1);
    };
    return;
}