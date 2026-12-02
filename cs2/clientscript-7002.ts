//
function script7002(int0: number, int1: number, int2: number): void {
    stack(script11786(int0));
    stack(script7980(int0));
    script1933();
    if (BRANCH_EQUALS(1)) {
        printmessage(`You can't drag abilities or actions onto the first ${inttostring(12, 10)} slots of your primary action bar whilst in Auto Revolution mode.`);
        printmessage("To start editing your Revolution bar and ability order, switch to Revolution mode in combat settings.");
        script8442(int0, int1, int2);
        script6993(0, 0, 0, -1);
        return;
    } else {
        stack(script11786(int2));
        stack(script7980(int2));
        script1933();
        if (BRANCH_EQUALS(1)) {
            printmessage(`You can't drag abilities or actions onto the first ${inttostring(12, 10)} slots of your primary action bar whilst in Auto Revolution mode.`);
            printmessage("To start editing your Revolution bar and ability order, switch to Revolution mode in combat settings.");
            script8442(int0, int1, int2);
            script6993(0, 0, 0, -1);
            return;
        };
    };
    var int4 = -1;
    if ((((varbitplayer_1892 == 1) && (int2 != 23920660)) && (script10484(int2) == 0))) {
        script8442(int0, int1, int2);
        return;
    };
    stack(int0);
    script21294();
    if (BRANCH_EQUALS(1)) {
        if (((int1 != -1) && (CC_FIND(int0, int1) == 1))) {
            int4 = cc_getparam(7544);
        };
        stack(int4);
        script21293();
        if (BRANCH_EQUALS(0)) {
            script8442(int0, int1, int2);
            return;
        };
    };
    stack(int0);
    stack(int1);
    stack(int2);
    stack(int3);
    script21550();
    if (((int0 == 23920660) || (int2 == 23920660))) {
        script8442(int0, int1, int2);
        return;
    };
    if ((CC_FIND(int0, int1) == 1)) {
        CC_SETONDRAG(callback(script7969, -2147483645, -2147483643));
    };
    script8442(int0, int1, int2);
    var int5 = script7980(int2);
    var int6 = script7980(int0);
    var int7 = script11786(int2);
    var int8 = script11786(int0);
    var int9 = script11799(int7);
    var int10 = script11799(int8);
    if ((int0 == int2)) {
        if ((((int6 != -1) || (int0 == -1)) || (int2 == -1))) {
            return;
        };
    } else if (((int0 == -1) || (int2 == -1))) {
        return;
    };
    switch (int2) {
        case 96796700:
        case 96796699:
        case 96796701: {
            if ((int6 != -1)) {
                script6739(16);
                script7970(int10, int6);
                if ((script6354(94109696) == 1)) {
                    script7970(1436, 0);
                };
            };
            return;
        }
        case 95289345:
        case 127467698: {
            script6739(17);
            script8442(int0, int1, int2);
            return;
        }
    };
    if ((int5 == -1)) {
        return;
    };
    if ((int7 == -1)) {
        return;
    };
    script6739(17);
    if ((int8 != -1)) {
        script7972(int10, int9, int8, int6, int7, int5);
    };
    var int2 = script7974(int9, int5);
    script6995(int9, int5, 0, 0, 0, -1);
    if ((int6 != -1)) {
        var int0 = script7974(int10, int6);
        script6995(int10, int6, 0, 0, 0, -1);
    } else {
        script7971(int0, int1, int2, int9, int5);
    };
    if (((int7 == 1003) || (int8 == 1003))) {
        if ((script6354(94109696) == 1)) {
            if ((int7 == 1003)) {
                int2 = script7974(1436, int5);
                script6995(1436, int5, 0, 0, 0, -1);
            };
            if ((int6 != -1)) {
                if ((int8 == 1003)) {
                    script6995(1436, int6, 0, 0, 0, -1);
                } else {
                    script7971(int0, int1, int2, 1436, int5);
                };
            } else {
                script7971(int0, int1, int2, 1436, int5);
            };
        };
    };
    script8808();
    return;
}