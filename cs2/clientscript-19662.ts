//
function script19662(): number {
    var int1 = (varclient_8614 - 1);
    var int2 = varclient_8616;
    var int3 = varclient_8615;
    var int4 = (varclient_8617 - 1);
    var int5 = script8314(17);
    var int6 = 0;
    var int7 = -1;
    varclient_8613 = 0;
    if ((script9908() == 1)) {
        varclient_8613 = 3;
    };
    varclient_8614 = 0;
    varclient_8615 = 0;
    varclient_8616 = 0;
    varclient_8617 = 0;
    if ((script6431() == 1)) {
        if ((int2 != 3)) {
            return;
        };
        if ((varbitclient_38843 == (17 + 1))) {
            if (((int1 != 17) || (int0 == 1))) {
                script8323(17, 0);
                if (((int1 != -1) && (int1 != 17))) {
                    script8311(int1);
                };
            };
        };
        if ((int4 != -1)) {
            varbitclient_62744 = int4;
        };
        script13842(49);
        return;
    };
    if ((varbitplayer_27169 == 1)) {
        if (((int2 != 1) && (int2 != 2))) {
            return;
        };
        if ((int4 != -1)) {
            stack(17);
            script21716();
            stack(int4);
            script21721();
        };
        if ((int2 == 2)) {
            int6 = varbitclient_60444;
        } else {
            int6 = varbitclient_22877;
        };
        if ((int6 != (17 + 1))) {
            return;
        };
        if (((int1 == 17) && (int0 == 0))) {
            return;
        };
        script8323(17, 1);
        if (((int1 != -1) && (int1 != 17))) {
            stack(int1);
            script21716();
            int7 = [];
            if ((int7 != -1)) {
                stack(int7);
                stack(int1);
                stack(0);
                script21710();
            } else {
                script10535(int1);
            };
        };
    } else {
        if ((int2 != 0)) {
            return;
        };
        if (((((int5 == 17) && (int1 != -1)) && (int1 != 17)) && (script8314(int1) == int5))) {
            script8313(int1);
        };
        if ((int3 == 0)) {
            script8323(17, 0);
        } else if (((int0 == 1) && (int1 == 17))) {
            script8323(17, 0);
        };
    };
    return;
}